import { supabase } from './customSupabaseClient';

export async function createAgendamento(bookingData) {
  const { data, error } = await supabase
    .from('agendamentos')
    .insert([{
      nome: bookingData.customerName,
      telefone: bookingData.customerPhone,
      servico: bookingData.services.map(s => s.name).join(', '),
      categoria: bookingData.category,
      data: bookingData.date,
      hora: bookingData.time,
      valor_total: bookingData.totalAmount,
      valor_sinal: bookingData.signalAmount,
      status: bookingData.status,
      data_confirmacao: bookingData.confirmedAt
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getAgendamentos() {
  const { data, error } = await supabase
    .from('agendamentos')
    .select('*')
    .order('data', { ascending: true })
    .order('hora', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function deleteAgendamento(id) {
  const { error } = await supabase
    .from('agendamentos')
    .delete()
    .eq('id', id);

  if (error) throw error;
}