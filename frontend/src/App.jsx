import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner';
import { HomePage, CatalogPage, BookPage, LoginPage, RegisterPage, ProfilePage, FavoritesPage, CartPage, CheckoutPage, OrdersPage, OrderDetailPage, AuthorRequestPage, PublisherDashboard, AdminDashboard, PublicListPage } from './Pages';
import './App.css';
import { api } from './api';

export function Protected({ principal, children, roles }) {
  if (!principal) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(principal.tipo)) return <Navigate to="/" replace />;
  return children;
}


function App() {
  const navigate = useNavigate();
  const [principal, setPrincipal] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    api('/auth/me').then(data => setPrincipal(data.principal || null)).catch(() => setPrincipal(null)).finally(() => setAuthReady(true));
  }, []);

  async function login(credentials) {
    const result = await api('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
    setPrincipal(result.principal);
    toast.success(`Bem-vindo${result.principal?.nome ? `, ${result.principal.nome}` : ''}!`);
    const destination = result.principal.tipo === 'editora' ? '/painel-editora' : result.principal.tipo === 'administrador' ? '/admin' : '/perfil';
    navigate(destination);
  }
  async function logout() {
    try { await api('/auth/logout', { method: 'POST' }); } catch { /* session may already have expired */ }
    setPrincipal(null);
    toast.success('Você saiu da sua conta.');
    navigate('/');
  }

  if (!authReady) return <div className="feso-loading"><span className="feso-spinner"/>Preparando a livraria...</div>;
  return (
    <>
      <Toaster position="bottom-right" richColors theme="dark" closeButton toastOptions={{ className: 'feso-toast' }} />
      <Routes>
        <Route path="/" element={<HomePage principal={principal} onLogout={logout} />} />
        <Route path="/catalogo" element={<CatalogPage principal={principal} onLogout={logout} />} />
        <Route path="/livro/:id" element={<BookPage principal={principal} onLogout={logout} />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />
        <Route path="/cadastro" element={<RegisterPage tipo="usuario" />} />
        <Route path="/cadastroAutor" element={<RegisterPage tipo="autor" />} />
        <Route path="/perfil" element={<Protected principal={principal}><ProfilePage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/usuario" element={<Navigate to="/perfil" replace />} />
        <Route path="/favoritos" element={<Protected principal={principal} roles={['usuario','autor']}><FavoritesPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/carrinho" element={<Protected principal={principal} roles={['usuario','autor']}><CartPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/checkout" element={<Protected principal={principal} roles={['usuario','autor']}><CheckoutPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/pedidos" element={<Protected principal={principal} roles={['usuario','autor']}><OrdersPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/pedido/:id" element={<Protected principal={principal} roles={['usuario','autor','administrador']}><OrderDetailPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/solicitacoes" element={<Protected principal={principal} roles={['autor']}><AuthorRequestPage principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/painel-editora" element={<Protected principal={principal} roles={['editora']}><PublisherDashboard principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/editora" element={<Navigate to="/painel-editora" replace />} />
        <Route path="/admin" element={<Protected principal={principal} roles={['administrador']}><AdminDashboard principal={principal} onLogout={logout} /></Protected>} />
        <Route path="/autores" element={<PublicListPage tipo="autores" principal={principal} onLogout={logout} />} />
        <Route path="/editoras" element={<PublicListPage tipo="editoras" principal={principal} onLogout={logout} />} />
        <Route path="/generos" element={<PublicListPage tipo="generos" principal={principal} onLogout={logout} />} />
        <Route path="/resenhas" element={<CatalogPage principal={principal} onLogout={logout} heading="Livros avaliados pela comunidade" sort="avaliacao" />} />
        <Route path="/cadastroEditora" element={<Navigate to="/login?tipo=editora" replace />} />
        <Route path="/loginEditora" element={<Navigate to="/login?tipo=editora" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
export default App;
