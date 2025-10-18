import http from "./http";

// Base path for Suppliers
const BASE = "/Suppliers";

export const listSuppliers = () => http.get(`${BASE}/`);
export const createSupplier = (payload) => http.post(`${BASE}/add`, payload);
export const getSupplier = (id) => http.get(`${BASE}/${id}`);
export const updateSupplierApi = (id, payload) => http.put(`${BASE}/${id}`, payload);
export const deleteSupplierApi = (id) => http.delete(`${BASE}/${id}`);

export const placeOrderApi = (supplierId, payload) =>
  http.post(`${BASE}/${supplierId}/orders`, payload);

export const listOrdersBySupplier = (supplierId) =>
  http.get(`${BASE}/${supplierId}/orders`);

export const updateOrderStatusApi = (orderId, status) =>
  http.put(`${BASE}/orders/${orderId}`, { status });

export const getSupplierHistoryApi = (supplierId) =>
  http.get(`${BASE}/${supplierId}/history`);

export const getTopSuppliersApi = () =>
  http.get(`${BASE}/analytics/performance`);
