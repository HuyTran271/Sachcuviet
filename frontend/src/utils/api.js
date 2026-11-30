// API client dùng chung cho frontend Sách Cũ Việt (Sprint 1 đến Sprint 3).
//
// Quy ước path:
// - Public: GET /products, GET /products/:id, GET /categories, GET /shops/:id.
// - Shop của người dùng: GET /shops/my, POST /shops, PUT /shops/my.
// - Sản phẩm của người bán: POST /products, PUT /products/:id, DELETE /products/:id.
// - Mọi request đều gửi kèm cookie phiên (credentials: 'include').

import { API_BASE_URL } from './auth.js';

export { API_BASE_URL };

// Origin của API (API_BASE_URL bỏ đuôi /api), dùng để prefix ảnh '/uploads/...'.
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

// Trả về URL đầy đủ của ảnh sản phẩm.
// - path đã là URL tuyệt đối (http/https/data:) thì giữ nguyên.
// - path bắt đầu bằng '/uploads' (hoặc '/' nói chung) thì prefix bằng API_ORIGIN.
// - path rỗng thì trả '' để phía gọi tự fallback ảnh mặc định.
export function productImageUrl(path) {
  if (!path) return '';
  if (/^(https?:\/\/|data:)/i.test(path)) return path;
  if (path.startsWith('/')) return `${API_ORIGIN}${path}`;
  return `${API_ORIGIN}/${path}`;
}

export async function request(path, { method = 'GET', body, isForm = false } = {}) {
  const headers = isForm ? {} : { 'Content-Type': 'application/json' };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    credentials: 'include',
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.');
  }

  return data;
}

export const apiGet = (path) => request(path, { method: 'GET' });

export const apiPost = (path, body) => request(path, { method: 'POST', body });

export const apiPut = (path, body) => request(path, { method: 'PUT', body });

export const apiDelete = (path) => request(path, { method: 'DELETE' });

// POST với FormData (upload ảnh): KHÔNG set Content-Type tay để
// trình duyệt tự gắn boundary của multipart/form-data.
export const apiPostForm = (path, formData) =>
  request(path, { method: 'POST', body: formData, isForm: true });

export const apiPutForm = (path, formData) =>
  request(path, { method: 'PUT', body: formData, isForm: true });

// ---------------------------------------------------------------------------
// Products & categories (public)
// ---------------------------------------------------------------------------

// params là object { q, category, shop, minPrice, maxPrice, condition, page, limit }.
// Các key rỗng ('' / null / undefined) được bỏ trước khi gửi.
export function listProducts(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.append(key, value);
    }
  });
  const qs = query.toString();
  return apiGet(qs ? `/products?${qs}` : '/products');
}

export const getProduct = (id) => apiGet(`/products/${encodeURIComponent(id)}`);

export const listCategories = () => apiGet('/categories');

// ---------------------------------------------------------------------------
// Shops
// ---------------------------------------------------------------------------

export function listShops(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.append(key, value);
    }
  });
  const qs = query.toString();
  return apiGet(qs ? `/shops?${qs}` : '/shops');
}

export const getMyShop = () => apiGet('/shops/my');

export const createShop = (formData) => apiPostForm('/shops', formData);

export const updateMyShop = (formData) => apiPutForm('/shops/my', formData);

export const getShop = (id) => apiGet(`/shops/${encodeURIComponent(id)}`);

// ---------------------------------------------------------------------------
// Products (seller)
// ---------------------------------------------------------------------------

export const createProduct = (formData) => apiPostForm('/products', formData);

export const updateProduct = (id, formData) =>
  apiPutForm(`/products/${encodeURIComponent(id)}`, formData);

export const deleteProduct = (id) => apiDelete(`/products/${encodeURIComponent(id)}`);

