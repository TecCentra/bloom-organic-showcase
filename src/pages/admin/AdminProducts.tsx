import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Upload,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { buildApiUrl, API_CONFIG } from '@/lib/config';
import { useMaterialConfirm } from '@/hooks/useMaterialConfirm';
import { useMaterialToast } from '@/hooks/useMaterialToast';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProductImage {
  image_id: string;
  image_url: string;
  alt_text: string;
  is_primary: boolean;
  created_at?: string;
}

interface Product {
  product_id: string;
  name: string;
  description: string;
  price: string;
  stock_quantity: number;
  sku: string;
  category_id: string;
  category_name?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  images: ProductImage[] | null;
}

interface Category {
  category_id?: string;
  id?: string;
  name: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface CreateFormData {
  name: string;
  slug: string;
  description: string;
  price: string;
  stock_quantity: string;
  sku: string;
  category_id: string;
  is_active: boolean;
}

interface EditFormData {
  name: string;
  description: string;
  price: string;
  stock_quantity: string;
  category_id: string;
}

// ─── Cache helpers ─────────────────────────────────────────────────────────────

const CACHE_KEY = 'admin_products_cache';
const CACHE_TTL = 5 * 60 * 1000;

const getCache = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
};

const setCache = (data: any) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
  } catch {}
};

const clearCache = () => localStorage.removeItem(CACHE_KEY);

// ─── Helpers ───────────────────────────────────────────────────────────────────

const generateSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const getPrimaryImage = (images: ProductImage[] | null): ProductImage | null => {
  if (!images || images.length === 0) return null;
  return images.find((img) => img.is_primary) ?? images[0];
};

// ─── Component ─────────────────────────────────────────────────────────────────

const AdminProducts: React.FC = () => {
  const { adminToken } = useAdminAuth();
  const { confirm } = useMaterialConfirm();
  const { toast } = useMaterialToast();

  // ── Data state ──
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);

  // ── UI state ──
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showLowStock, setShowLowStock] = useState(false);
  const [lowStockThreshold, setLowStockThreshold] = useState(10);
  const [imageLoadErrors, setImageLoadErrors] = useState<Record<string, boolean>>({});

  // ── Modal state ──
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isUploadImageModalOpen, setIsUploadImageModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [uploadImageProduct, setUploadImageProduct] = useState<Product | null>(null);

  // ── Form state ──
  const [createForm, setCreateForm] = useState<CreateFormData>({
    name: '',
    slug: '',
    description: '',
    price: '',
    stock_quantity: '',
    sku: '',
    category_id: '',
    is_active: true,
  });

  const [editForm, setEditForm] = useState<EditFormData>({
    name: '',
    description: '',
    price: '',
    stock_quantity: '',
    category_id: '',
  });

  // ── Image upload state ──
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploadImages_standalone, setUploadImages_standalone] = useState<File[]>([]);
  const [uploadPreviews_standalone, setUploadPreviews_standalone] = useState<string[]>([]);
  const [uploadImageError, setUploadImageError] = useState<string | null>(null);

  // ─── Fetch data ──────────────────────────────────────────────────────────────

  // Debounce the admin search so we request the server, not on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Restart at page 1 whenever the search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const fetchData = useCallback(async () => {
    if (!adminToken) return;

    const cached = getCache();
    if (cached && !debouncedSearch) {
      setProducts(cached.products);
      setCategories(cached.categories);
      setPagination(cached.pagination);
      setIsLoading(false);
    } else {
      setIsLoading(true);
    }

    try {
      setError(null);

      const [productsRes, categoriesRes] = await Promise.all([
        fetch(
          buildApiUrl(
            `${API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS}?page=${currentPage}&limit=10&search=${encodeURIComponent(debouncedSearch)}`
          ),
          { headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' } }
        ),
        fetch(
          buildApiUrl(`${API_CONFIG.ENDPOINTS.PUBLIC.CATEGORIES}?includeProducts=false`),
          { headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' } }
        ),
      ]);

      if (!productsRes.ok) throw new Error('Failed to fetch products');

      const productsData = await productsRes.json();
      const productsList: Product[] = productsData.data?.products ?? productsData.data ?? [];
      const sorted = [...productsList].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      setProducts(sorted);
      setPagination(productsData.data?.pagination ?? null);

      let fetchedCategories: Category[] = [];
      if (categoriesRes.ok) {
        const catData = await categoriesRes.json();
        fetchedCategories =
          catData.data?.categories ??
          (Array.isArray(catData.data) ? catData.data : null) ??
          (Array.isArray(catData) ? catData : []);
        setCategories(fetchedCategories);
      }

      setCache({ products: sorted, categories: fetchedCategories, pagination: productsData.data?.pagination });
    } catch (err) {
      if (!getCache()) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      }
    } finally {
      setIsLoading(false);
    }
  }, [adminToken, currentPage, debouncedSearch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ─── Derived data ────────────────────────────────────────────────────────────

  const getCategoryName = (categoryId: string | null | undefined): string => {
    if (!categoryId) return 'No Category';
    const cat = categories.find(
      (c) => (c.category_id ?? c.id)?.toString() === categoryId.toString()
    );
    return cat?.name ?? 'No Category';
  };

  // When a server-side search is active, trust the API results (they may match
  // description too, which the client-side filter would wrongly hide).
  const filteredProducts = debouncedSearch
    ? products
    : products.filter(
        (p) =>
          !searchTerm.trim() ||
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (p.category_name ?? getCategoryName(p.category_id))
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );

  // ─── Image upload (shared) ───────────────────────────────────────────────────

  const uploadImagesToProduct = async (productId: string, files: File[]) => {
    if (files.length === 0) return;
    const fd = new FormData();
    files.forEach((f) => fd.append('image', f));
    const res = await fetch(
      buildApiUrl(`${API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS}/${productId}/images`),
      { method: 'POST', headers: { Authorization: `Bearer ${adminToken}` }, body: fd }
    );
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message ?? 'Failed to upload images');
    }
    return res.json();
  };

  // ─── Create product ──────────────────────────────────────────────────────────

  const resetCreateForm = () => {
    setCreateForm({ name: '', slug: '', description: '', price: '', stock_quantity: '', sku: '', category_id: '', is_active: true });
    setSelectedImages([]);
    imagePreviews.forEach((url) => URL.revokeObjectURL(url));
    setImagePreviews([]);
    setError(null);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setSelectedImages((prev) => [...prev, ...files]);
    setImagePreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
  };

  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleCreateProduct = async () => {
    try {
      setIsSubmitting(true);
      setError(null);

      const payload = {
        name: createForm.name.trim(),
        slug: createForm.slug.trim() || generateSlug(createForm.name.trim()),
        description: createForm.description,
        price: parseFloat(createForm.price),
        stock_quantity: parseInt(createForm.stock_quantity),
        sku: createForm.sku.trim(),
        category_id: createForm.category_id,
        is_active: createForm.is_active,
      };

      const res = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS), {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? 'Failed to create product');
      }

      const data = await res.json();
      const productId =
        data.data?.product_id ??
        data.data?.product?.product_id ??
        data.data?.id ??
        data.product_id ??
        data.id;

      if (productId && selectedImages.length > 0) {
        try {
          await uploadImagesToProduct(productId, selectedImages);
          toast({ description: `Product created with ${selectedImages.length} image(s)`, variant: 'success', duration: 3000 });
        } catch {
          toast({ description: 'Product created but images failed to upload', variant: 'default', duration: 3000 });
        }
      } else {
        toast({ description: 'Product created successfully', variant: 'success', duration: 3000 });
      }

      setIsCreateModalOpen(false);
      resetCreateForm();
      clearCache();
      setTimeout(() => window.location.reload(), 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create product';
      setError(msg);
      toast({ title: 'Error', description: msg, variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Edit product ────────────────────────────────────────────────────────────

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setEditForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock_quantity: String(product.stock_quantity),
      category_id: product.category_id,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateProduct = async () => {
    if (!selectedProduct) return;
    try {
      setIsSubmitting(true);

      const payload: Partial<Record<string, any>> = {};
      if (editForm.name !== selectedProduct.name) payload.name = editForm.name;
      if (editForm.price !== selectedProduct.price) payload.price = parseFloat(editForm.price);
      if (String(editForm.stock_quantity) !== String(selectedProduct.stock_quantity))
        payload.stock_quantity = parseInt(editForm.stock_quantity);
      if (editForm.description !== selectedProduct.description) payload.description = editForm.description;
      if (editForm.category_id !== selectedProduct.category_id) payload.category_id = editForm.category_id;

      if (Object.keys(payload).length === 0) {
        toast({ title: 'No Changes', description: 'No changes were made', variant: 'default' });
        setIsEditModalOpen(false);
        return;
      }

      const res = await fetch(
        buildApiUrl(`${API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS}/${selectedProduct.product_id}`),
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? 'Failed to update product');
      }

      setProducts((prev) =>
        prev.map((p) =>
          p.product_id === selectedProduct.product_id
            ? { ...p, ...payload, updated_at: new Date().toISOString() }
            : p
        )
      );
      clearCache();
      toast({ title: 'Product Updated', description: `${editForm.name} updated successfully`, variant: 'success' });
      setIsEditModalOpen(false);
      setSelectedProduct(null);
    } catch (err: any) {
      toast({
        title: 'Update Failed',
        description: err.message ?? 'Failed to update product',
        variant: 'destructive',
        action: { label: 'Retry', onClick: handleUpdateProduct },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Delete product ──────────────────────────────────────────────────────────

  const handleDelete = async (productId: string) => {
    const product = products.find((p) => p.product_id === productId);
    const name = product?.name ?? 'this product';

    const confirmed = await confirm({
      title: 'Delete Product',
      message: `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      confirmColor: 'error',
    });
    if (!confirmed) return;

    try {
      const res = await fetch(buildApiUrl(`${API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS}/${productId}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? 'Failed to delete product');
      }
      setProducts((prev) => prev.filter((p) => p.product_id !== productId));
      clearCache();
      toast({ title: 'Product Deleted', description: `${name} deleted successfully`, variant: 'success' });
    } catch (err: any) {
      toast({
        title: 'Delete Failed',
        description: err.message ?? 'Failed to delete product',
        variant: 'destructive',
        action: { label: 'Retry', onClick: () => handleDelete(productId) },
      });
    }
  };

  // ─── Delete product image ────────────────────────────────────────────────

  const handleDeleteImage = async (productId: string, imageId: string, imageLabel = 'this image') => {
    const confirmed = await confirm({
      title: 'Delete Image',
      message: `Are you sure you want to delete "${imageLabel}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      confirmColor: 'error',
    });
    if (!confirmed) return;

    try {
      const res = await fetch(
        buildApiUrl(
          `${API_CONFIG.ENDPOINTS.PUBLIC.PRODUCTS}/${productId}/images/${imageId}`
        ),
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${adminToken}`,
            'Content-Type': 'application/json',
          },
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? 'Failed to delete image');
      }

      // Drop the image from local state + cache so the UI reflects the change
      const removeImageFrom = (p: Product) =>
        p.product_id === productId
          ? { ...p, images: (p.images ?? []).filter((img) => img.image_id !== imageId) }
          : p;
      setProducts((prev) => prev.map(removeImageFrom));
      setSelectedProduct((prev) => (prev ? removeImageFrom(prev) : prev));
      clearCache();
      toast({
        title: 'Image Deleted',
        description: 'The image has been successfully deleted',
        variant: 'success',
      });
    } catch (err: any) {
      toast({
        title: 'Delete Failed',
        description: err.message ?? 'Failed to delete image',
        variant: 'destructive',
        action: {
          label: 'Retry',
          onClick: () => handleDeleteImage(productId, imageId, imageLabel),
        },
      });
    }
  };

  // ─── Standalone image upload ─────────────────────────────────────────────────

  const handleOpenImageUpload = (product: Product) => {
    setUploadImageProduct(product);
    setUploadImages_standalone([]);
    uploadPreviews_standalone.forEach((u) => URL.revokeObjectURL(u));
    setUploadPreviews_standalone([]);
    setUploadImageError(null);
    setIsUploadImageModalOpen(true);
  };

  const handleStandaloneImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setUploadImages_standalone(files);
    uploadPreviews_standalone.forEach((u) => URL.revokeObjectURL(u));
    setUploadPreviews_standalone(files.map((f) => URL.createObjectURL(f)));
  };

  const handleUploadProductImage = async () => {
    if (!uploadImageProduct || uploadImages_standalone.length === 0) return;
    try {
      setIsSubmitting(true);
      setUploadImageError(null);
      await uploadImagesToProduct(uploadImageProduct.product_id, uploadImages_standalone);
      toast({ description: `${uploadImages_standalone.length} image(s) uploaded successfully`, variant: 'success', duration: 3000 });
      setIsUploadImageModalOpen(false);
      setUploadImageProduct(null);
      // Update the imageLoadErrors so it re-renders correctly
      setImageLoadErrors((prev) => {
        const next = { ...prev };
        delete next[uploadImageProduct.product_id];
        return next;
      });
      clearCache();
      setTimeout(() => window.location.reload(), 1000);
    } catch (err: any) {
      setUploadImageError(err.message ?? 'Failed to upload image');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Low stock ───────────────────────────────────────────────────────────────

  const fetchLowStockProducts = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(
        buildApiUrl(`${API_CONFIG.ENDPOINTS.ADMIN.PRODUCTS_LOW_STOCK}?threshold=${lowStockThreshold}`),
        { headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' } }
      );
      if (!res.ok) throw new Error('Failed to fetch low stock products');
      const data = await res.json();
      setLowStockProducts(data.data?.products ?? data.data ?? []);
      setShowLowStock(true);
    } catch (err: any) {
      toast({ title: 'Error', description: err.message ?? 'Failed to fetch low stock products', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  // ─── UI helpers ──────────────────────────────────────────────────────────────

  const getStatusBadge = (product: Product) => {
    if (!product.is_active) return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
    if (product.stock_quantity === 0) return <Badge className="bg-red-100 text-red-800">Out of Stock</Badge>;
    return <Badge className="bg-green-100 text-green-800">Active</Badge>;
  };

  // ─── Image cell (shared between main table + low stock table) ────────────────

  const ImageCell = ({ product }: { product: Product }) => {
    const primary = getPrimaryImage(product.images);
    const hasError = imageLoadErrors[product.product_id];
    const showUploadHint = !primary || hasError;

    return (
      <div
        className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 relative group cursor-pointer"
        title={showUploadHint ? 'Click to upload image' : 'Click to replace image'}
        onClick={() => handleOpenImageUpload(product)}
      >
        {primary && !hasError ? (
          <>
            <img
              src={primary.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={() =>
                setImageLoadErrors((prev) => ({ ...prev, [product.product_id]: true }))
              }
            />
            {/* Hover overlay for products that already have images */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Upload className="h-4 w-4 text-white" />
            </div>
          </>
        ) : (
          /* No image or broken image — show upload prompt */
          <div className="w-full h-full bg-gray-100 group-hover:bg-blue-50 transition-colors flex flex-col items-center justify-center gap-0.5">
            <ImageIcon className="h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
            <span className="text-[9px] leading-tight text-gray-400 group-hover:text-blue-500 transition-colors text-center px-0.5">
              Upload
            </span>
          </div>
        )}
      </div>
    );
  };

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-4">

      {/* ── Page header ── */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 text-sm">Manage your product inventory</p>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading}
            onClick={() => { clearCache(); window.location.reload(); }}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" size="sm" disabled={isLoading} onClick={fetchLowStockProducts}>
            <AlertCircle className="h-4 w-4 mr-2" />
            Low Stock
          </Button>
          <Button onClick={() => { resetCreateForm(); setIsCreateModalOpen(true); }}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* ── Global error ── */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      {/* ── Search bar ── */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by name, SKU or category…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* ── Low stock panel ── */}
      {showLowStock && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Low Stock Products (threshold: {lowStockThreshold})</CardTitle>
              <div className="flex space-x-2 items-center">
                <Input
                  type="number"
                  placeholder="Threshold"
                  value={lowStockThreshold}
                  onChange={(e) => setLowStockThreshold(parseInt(e.target.value) || 10)}
                  className="w-24"
                />
                <Button variant="outline" size="sm" onClick={() => setShowLowStock(false)}>
                  Show All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length === 0 ? (
              <p className="text-center py-8 text-gray-500">No low stock products found</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockProducts.map((product) => (
                    <TableRow key={product.product_id}>
                      <TableCell><ImageCell product={product} /></TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category_name ?? getCategoryName(product.category_id)}</TableCell>
                      <TableCell>KSH {parseFloat(product.price).toFixed(2)}</TableCell>
                      <TableCell>
                        <span className={product.stock_quantity < lowStockThreshold ? 'text-red-600 font-bold' : ''}>
                          {product.stock_quantity}
                        </span>
                      </TableCell>
                      <TableCell>{getStatusBadge(product)}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(product)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => { setSelectedProduct(product); setIsViewModalOpen(true); }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      {/* ── Main products table ── */}
      {!showLowStock && (
        <>
          {isLoading ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin mr-2" />
                <span>Loading products…</span>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  All Products ({filteredProducts.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.product_id}>
                        <TableCell><ImageCell product={product} /></TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>{product.category_name ?? getCategoryName(product.category_id)}</TableCell>
                        <TableCell>KSH {parseFloat(product.price).toFixed(2)}</TableCell>
                        <TableCell>{product.stock_quantity}</TableCell>
                        <TableCell>{getStatusBadge(product)}</TableCell>
                        <TableCell>{new Date(product.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(product)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => { setSelectedProduct(product); setIsViewModalOpen(true); }}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDelete(product.product_id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Pagination */}
                {pagination && pagination.pages > 1 && (
                  <div className="mt-4 flex justify-end">
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                          />
                        </PaginationItem>
                        {[...Array(pagination.pages)].map((_, idx) => {
                          const pg = idx + 1;
                          if (pg === 1 || pg === pagination.pages || (pg >= currentPage - 1 && pg <= currentPage + 1)) {
                            return (
                              <PaginationItem key={pg}>
                                <PaginationLink
                                  onClick={() => setCurrentPage(pg)}
                                  isActive={currentPage === pg}
                                  className="cursor-pointer"
                                >
                                  {pg}
                                </PaginationLink>
                              </PaginationItem>
                            );
                          }
                          if (pg === currentPage - 2 || pg === currentPage + 2) {
                            return <PaginationItem key={pg}>…</PaginationItem>;
                          }
                          return null;
                        })}
                        <PaginationItem>
                          <PaginationNext
                            onClick={() => setCurrentPage((p) => Math.min(pagination.pages, p + 1))}
                            className={currentPage === pagination.pages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* ════════════════════════════════════════════════════════════════
          MODALS
      ════════════════════════════════════════════════════════════════ */}

      {/* ── Create Product Modal ── */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Product</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            {/* Name + Slug */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="c-name">Product Name *</Label>
                <Input
                  id="c-name"
                  placeholder="Enter product name"
                  value={createForm.name}
                  onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="c-slug">Slug</Label>
                <Input
                  id="c-slug"
                  placeholder="auto-generated-from-name"
                  value={createForm.slug}
                  onChange={(e) => setCreateForm((f) => ({ ...f, slug: e.target.value }))}
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty to auto-generate</p>
              </div>
            </div>

            {/* SKU + Category */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="c-sku">SKU *</Label>
                <Input
                  id="c-sku"
                  placeholder="Enter SKU"
                  value={createForm.sku}
                  onChange={(e) => setCreateForm((f) => ({ ...f, sku: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="c-cat">Category *</Label>
                <select
                  id="c-cat"
                  className="w-full p-2.5 border border-gray-300 rounded-md text-sm"
                  value={createForm.category_id}
                  onChange={(e) => setCreateForm((f) => ({ ...f, category_id: e.target.value }))}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.category_id ?? cat.id} value={cat.category_id ?? cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price + Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="c-price">Price (KSH) *</Label>
                <Input
                  id="c-price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={createForm.price}
                  onChange={(e) => setCreateForm((f) => ({ ...f, price: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="c-stock">Stock Quantity *</Label>
                <Input
                  id="c-stock"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={createForm.stock_quantity}
                  onChange={(e) => setCreateForm((f) => ({ ...f, stock_quantity: e.target.value }))}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="c-desc">Description</Label>
              <textarea
                id="c-desc"
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-md text-sm"
                placeholder="Enter product description"
                value={createForm.description}
                onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>

            {/* Active toggle */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="c-active"
                checked={createForm.is_active}
                onChange={(e) => setCreateForm((f) => ({ ...f, is_active: e.target.checked }))}
                className="rounded border-gray-300"
              />
              <Label htmlFor="c-active">Active</Label>
            </div>

            {/* Image upload */}
            <div>
              <Label>Product Images</Label>
              <div className="mt-2">
                <input
                  type="file"
                  id="c-images"
                  multiple
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <label
                  htmlFor="c-images"
                  className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Select Images
                </label>
                <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF supported. Multiple allowed.</p>
              </div>

              {imagePreviews.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {imagePreviews.map((src, i) => (
                    <div key={i} className="relative">
                      <img src={src} alt={`Preview ${i + 1}`} className="w-full h-24 object-cover rounded-lg border border-gray-200" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2 pt-2">
              <Button variant="outline" onClick={() => setIsCreateModalOpen(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                onClick={handleCreateProduct}
                disabled={
                  isSubmitting ||
                  !createForm.name ||
                  !createForm.sku ||
                  !createForm.price ||
                  !createForm.stock_quantity ||
                  !createForm.category_id
                }
              >
                {isSubmitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Creating…</> : 'Create Product'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Edit Product Modal ── */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Product Name *</Label>
                <Input
                  placeholder="Enter product name"
                  value={editForm.name}
                  onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label>Category</Label>
                <select
                  className="w-full p-2.5 border border-gray-300 rounded-md text-sm"
                  value={editForm.category_id}
                  onChange={(e) => setEditForm((f) => ({ ...f, category_id: e.target.value }))}
                  disabled={isSubmitting}
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.category_id ?? cat.id} value={cat.category_id ?? cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price (KSH) *</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={editForm.price}
                  onChange={(e) => setEditForm((f) => ({ ...f, price: e.target.value }))}
                  disabled={isSubmitting}
                />
              </div>
              <div>
                <Label>Stock Quantity *</Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={editForm.stock_quantity}
                  onChange={(e) => setEditForm((f) => ({ ...f, stock_quantity: e.target.value }))}
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <textarea
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-md text-sm"
                placeholder="Enter product description"
                value={editForm.description}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                disabled={isSubmitting}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button
                onClick={handleUpdateProduct}
                disabled={isSubmitting || !editForm.name || !editForm.price || !editForm.stock_quantity}
              >
                {isSubmitting ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Updating…</> : 'Update Product'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── View Product Modal ── */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Product Details — {selectedProduct?.name}</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Product Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {selectedProduct.name}</p>
                    <p><span className="font-medium">SKU:</span> {selectedProduct.sku}</p>
                    <p><span className="font-medium">Price:</span> KSH {parseFloat(selectedProduct.price).toFixed(2)}</p>
                    <p><span className="font-medium">Stock:</span> {selectedProduct.stock_quantity}</p>
                    <p><span className="font-medium">Category:</span> {selectedProduct.category_name ?? getCategoryName(selectedProduct.category_id)}</p>
                    <p><span className="font-medium">Status:</span> {getStatusBadge(selectedProduct)}</p>
                    <p><span className="font-medium">Created:</span> {new Date(selectedProduct.created_at).toLocaleString()}</p>
                    <p><span className="font-medium">Updated:</span> {new Date(selectedProduct.updated_at).toLocaleString()}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Description</h3>
                  <p className="text-sm text-gray-600 whitespace-pre-line">{selectedProduct.description}</p>
                </div>
              </div>

              {/* Product images */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">
                    Product Images ({selectedProduct.images?.length ?? 0})
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => { setIsViewModalOpen(false); handleOpenImageUpload(selectedProduct); }}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Image
                  </Button>
                </div>

                {selectedProduct.images && selectedProduct.images.length > 0 ? (
                  <div className="grid grid-cols-4 gap-4">
                    {selectedProduct.images.map((img, idx) => (
                      <div key={img.image_id}>
                        <div className="relative">
                          <img
                            src={img.image_url}
                            alt={img.alt_text ?? `Image ${idx + 1}`}
                            className="w-full h-40 object-cover rounded-lg border border-gray-200"
                            onError={(e) => { e.currentTarget.src = '/placeholder.svg'; }}
                          />
                          <button
                            type="button"
                            title="Delete image"
                            onClick={() =>
                              handleDeleteImage(
                                selectedProduct.product_id,
                                img.image_id,
                                img.alt_text || `image ${idx + 1}`
                              )
                            }
                            className="absolute top-1 right-1 bg-red-600/90 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-1 text-xs text-gray-500">
                          <p>Primary: {img.is_primary ? 'Yes' : 'No'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
                    onClick={() => { setIsViewModalOpen(false); handleOpenImageUpload(selectedProduct); }}
                  >
                    <ImageIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">No images yet. Click to upload.</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>Close</Button>
                <Button onClick={() => { setIsViewModalOpen(false); handleEdit(selectedProduct); }}>
                  Edit Product
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Upload Image Modal ── */}
      <Dialog open={isUploadImageModalOpen} onOpenChange={setIsUploadImageModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Upload Image{uploadImageProduct ? ` — ${uploadImageProduct.name}` : ''}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {uploadImageError && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {uploadImageError}
              </div>
            )}

            <div>
              <input
                type="file"
                id="standalone-upload"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleStandaloneImageSelect}
              />
              <label
                htmlFor="standalone-upload"
                className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50"
              >
                <Upload className="h-4 w-4 mr-2" />
                Select Images
              </label>
              <p className="text-xs text-gray-500 mt-1">JPG, PNG, GIF supported. Multiple allowed.</p>
            </div>

            {uploadPreviews_standalone.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {uploadPreviews_standalone.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Preview ${i + 1}`}
                    className="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                ))}
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsUploadImageModalOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUploadProductImage}
                disabled={isSubmitting || uploadImages_standalone.length === 0}
              >
                {isSubmitting ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Uploading…</>
                ) : (
                  `Upload ${uploadImages_standalone.length > 0 ? `(${uploadImages_standalone.length})` : ''}`
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default AdminProducts;