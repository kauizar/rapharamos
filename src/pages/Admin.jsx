import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, LogOut, Trash2, Calendar, User, Phone, Clock, Loader2, DollarSign, CheckCircle } from 'lucide-react';
import { getAgendamentos, deleteAgendamento } from '@/lib/database';
import { useToast } from '@/components/ui/use-toast';

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const authStatus = sessionStorage.getItem('isAdminAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      fetchBookings();
    }
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // Fetch confirmed bookings from Supabase
      const data = await getAgendamentos();
      // Filter here or rely on backend. Currently backend gets all, so we filter.
      const confirmed = data.filter(b => b.status === 'confirmed');
      setBookings(confirmed);
    } catch (e) {
      console.error("Failed to load bookings", e);
      toast({ title: "Erro", description: "Falha ao carregar agendamentos.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === '7751') {
      setIsAuthenticated(true);
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      fetchBookings();
      setError('');
    } else {
      setError('Senha incorreta');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAdminAuthenticated');
    setPassword('');
    navigate('/');
  };

  const handleDeleteBooking = async (id) => {
    try {
      await deleteAgendamento(id);
      setBookings(prev => prev.filter(b => b.id !== id));
      setDeleteConfirmId(null);
      toast({ title: "Removido", description: "Agendamento excluído com sucesso." });
    } catch (err) {
      toast({ title: "Erro", description: "Não foi possível excluir.", variant: "destructive" });
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('pt-BR', {
        day: '2-digit', month: '2-digit', year: '2-digit',
        hour: '2-digit', minute: '2-digit'
    });
  };

  // Helper to format date strictly from YYYY-MM-DD string without timezone conversion
  const formatDateFromDB = (dateStr) => {
    if (!dateStr) return 'N/A';
    // Expects YYYY-MM-DD
    const [year, month, day] = dateStr.split('-');
    if (!year || !month || !day) return dateStr;
    return `${day}/${month}/${year}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center p-4">
        <Helmet><title>Admin Login - Rapha Ramos</title></Helmet>
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-stone-900 border border-stone-800 p-8 rounded-xl shadow-2xl"
        >
            <div className="flex justify-center mb-6">
                <div className="p-4 bg-emerald-900/30 rounded-full">
                    <Lock className="w-8 h-8 text-emerald-500" />
                </div>
            </div>
            <h1 className="text-2xl font-bold text-center text-white mb-6">Área Restrita</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <Input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Senha de acesso"
                        className="bg-stone-800 border-stone-700 text-white placeholder:text-stone-500"
                    />
                </div>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
                    Entrar
                </Button>
            </form>
            <div className="mt-4 text-center">
                 <Button variant="link" onClick={() => navigate('/')} className="text-stone-500 hover:text-stone-300">
                    Voltar para o site
                 </Button>
            </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-gray-100 p-4 md:p-8">
      <Helmet><title>Painel Admin - Rapha Ramos</title></Helmet>
      
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-emerald-600 font-playfair">Painel de Agendamentos</h1>
                <p className="text-gray-400">Gerencie os horários marcados pelos clientes</p>
            </div>
            <div className="flex gap-2">
                <Button onClick={fetchBookings} variant="outline" className="border-emerald-600/50 text-emerald-600 hover:bg-emerald-900 hover:text-emerald-500">
                    Atualizar
                </Button>
                <Button onClick={handleLogout} variant="outline" className="border-red-600/50 text-red-600 hover:bg-red-900 hover:text-red-500">
                    <LogOut className="w-4 h-4 mr-2" /> Sair
                </Button>
            </div>
        </header>

        {loading ? (
            <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
            </div>
        ) : bookings.length === 0 ? (
            <div className="text-center py-20 bg-stone-900 rounded-xl border border-dashed border-stone-700">
                <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl text-gray-200 font-semibold">Nenhum agendamento confirmado</h3>
                <p className="text-gray-400">Os agendamentos confirmados aparecerão aqui.</p>
            </div>
        ) : (
            <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                {bookings.map((booking) => (
                    <motion.div
                        key={booking.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        // Reduced padding on mobile (p-4) vs desktop (md:p-5)
                        className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-lg hover:border-emerald-500/30 transition-colors p-4 md:p-5"
                    >
                        <div className="pb-3 md:pb-5 border-b border-stone-800 flex justify-between items-start bg-stone-900">
                            <div>
                                {/* Reduced font size on mobile (text-base) vs desktop (md:text-lg) */}
                                <h3 className="font-bold text-base md:text-lg text-emerald-500 flex items-center gap-1 md:gap-2">
                                    <User className="w-3 h-3 md:w-4 md:h-4 text-emerald-500" /> {booking.nome}
                                </h3>
                                {/* Reduced font size on mobile (text-xs) vs desktop (md:text-sm) */}
                                <p className="text-xs md:text-sm text-gray-400 flex items-center gap-1 md:gap-2 mt-1">
                                    <Phone className="w-3 h-3" /> {booking.telefone}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className="block text-xs text-gray-400 mb-1">Status</span>
                                <span className="inline-block px-2 py-1 bg-emerald-900/50 text-emerald-300 text-xs rounded-full font-medium border border-emerald-800/50">
                                    Confirmado
                                </span>
                            </div>
                        </div>
                        
                        <div className="pt-3 md:pt-5 space-y-3 md:space-y-4">
                            <div className="flex justify-between items-center bg-stone-800 p-2 md:p-3 rounded-lg border border-stone-700">
                                <div className="flex items-center gap-2 md:gap-3">
                                    <div className="p-1 md:p-2 bg-stone-700 rounded-md">
                                        <Calendar className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold">Data</p>
                                        <p className="font-medium text-sm md:text-base text-gray-100">
                                            {formatDateFromDB(booking.data)}
                                        </p>
                                    </div>
                                </div>
                                <div className="h-6 md:h-8 w-px bg-stone-700"></div>
                                <div className="flex items-center gap-2 md:gap-3">
                                    <div className="p-1 md:p-2 bg-stone-700 rounded-md">
                                        <Clock className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-bold">Hora</p>
                                        <p className="font-medium text-sm md:text-base text-gray-100">{booking.hora}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="px-2 py-1 md:px-3 md:py-2 bg-emerald-900/30 rounded border border-emerald-800/50">
                                <p className="text-xs text-gray-400 uppercase font-bold">Categoria</p>
                                <p className="text-sm md:text-base text-emerald-300 font-medium">{booking.categoria}</p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold mb-1 md:mb-2">Serviços</p>
                                <div className="text-sm text-gray-200 border-b border-stone-800/50 pb-2">
                                    {booking.servico}
                                </div>
                            </div>

                            <div className="pt-2 grid grid-cols-2 gap-3 md:gap-4">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold">Total</p>
                                    <p className="text-base md:text-lg font-bold text-emerald-300">R$ {booking.valor_total?.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold flex items-center gap-1">
                                        <DollarSign className="w-3 h-3 text-emerald-500"/> Sinal Pago (40%)
                                    </p>
                                    <p className="text-base md:text-lg font-bold text-emerald-400">R$ {booking.valor_sinal?.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="bg-stone-800 p-2 rounded border border-stone-700 mt-2">
                                <p className="text-[10px] text-gray-400 uppercase font-bold flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3 text-emerald-600" /> Confirmado em
                                </p>
                                <p className="text-xs md:text-sm font-medium text-gray-200">
                                    {formatDateTime(booking.data_confirmacao)}
                                </p>
                            </div>

                            <div className="pt-3 md:pt-4 mt-2 border-t border-stone-800 flex justify-end">
                                {deleteConfirmId === booking.id ? (
                                    <div className="flex gap-2">
                                        <Button 
                                            size="sm" 
                                            onClick={() => handleDeleteBooking(booking.id)}
                                            className="bg-red-600 hover:bg-red-700 text-white"
                                        >
                                            Sim
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="outline"
                                            onClick={() => setDeleteConfirmId(null)}
                                            className="border-gray-500 text-gray-300 hover:bg-stone-800 hover:text-gray-100"
                                        >
                                            Não
                                        </Button>
                                    </div>
                                ) : (
                                    <Button 
                                        size="sm" 
                                        variant="ghost" 
                                        onClick={() => setDeleteConfirmId(booking.id)}
                                        className="text-gray-400 hover:text-red-500 hover:bg-stone-800 w-full"
                                    >
                                        <Trash2 className="w-4 h-4 mr-2" /> Excluir Agendamento
                                    </Button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
                </AnimatePresence>
            </div>
        )}
      </div>
    </div>
  );
}

export default Admin;