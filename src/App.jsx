import { Link, Outlet, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import FeaturesPage from './pages/FeaturesPage.jsx';
import IntegrationsPage from './pages/IntegrationsPage.jsx';
import TarifsPage from './pages/TarifsPage.jsx';
import DocsPage from './pages/DocsPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function PlaceholderLayout() {
    return (
        <main className="placeholder">
            <Outlet />
            <Link to="/">На главную</Link>
        </main>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />

            <Route element={<PlaceholderLayout />}>
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/integrations" element={<IntegrationsPage />} />
                <Route path="/tarifs" element={<TarifsPage />} />
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/contacts" element={<ContactsPage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}