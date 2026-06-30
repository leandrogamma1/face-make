-- ⚡ BOLT: Performance Optimization
-- This index improves the performance of the listClientes query which orders by created_at DESC.
CREATE INDEX IF NOT EXISTS idx_clientes_created_at ON public.clientes(created_at DESC);
