import React, { useState, useEffect, useMemo } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import frLocale from '@fullcalendar/core/locales/fr';
import { Calendar as CalendarIcon, Plus, AlertCircle } from 'lucide-react';
import { useAppointments } from '../hooks/useAppointments';
import AppointmentForm from '../components/appointments/AppointmentForm';
import Modal from '../components/common/Modal';
import Alert from '../components/common/Alert';

const Planning = () => {
  const { appointments, loading, error, fetchAppointments, createAppointment, updateAppointment } = useAppointments(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const events = useMemo(() => {
    const colors = {
      SCHEDULED: '#3b82f6',
      COMPLETED: '#10b981',
      CANCELLED: '#ef4444',
      NO_SHOW: '#f59e0b',
    };

    return appointments.map((appointment) => {
      const patientName = appointment.patient
        ? `${appointment.patient.firstName} ${appointment.patient.lastName}`
        : 'Patient inconnu';
      const endDate = new Date(appointment.startAt);
      endDate.setMinutes(endDate.getMinutes() + appointment.durationMinutes);

      return {
        id: appointment.id,
        title: patientName,
        start: appointment.startAt,
        end: endDate.toISOString(),
        backgroundColor: colors[appointment.status] || '#6b7280',
        borderColor: colors[appointment.status] || '#6b7280',
        extendedProps: {
          ...appointment,
          patientName,
        },
      };
    });
  }, [appointments]);

  // Gestion du clic sur un créneau vide
  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
    setSelectedAppointment(null);
    setIsModalOpen(true);
  };

  // Gestion du clic sur un événement existant
  const handleEventClick = (info) => {
    const appointment = appointments.find((a) => a.id === info.event.id);
    if (appointment) {
      setSelectedAppointment(appointment);
      setSelectedDate(null);
      setIsModalOpen(true);
    }
  };

  // Création d'un nouveau rendez-vous
  const handleCreate = async (data) => {
    const result = await createAppointment(data);
    if (result.success) {
      handleCloseModal();
      setAlert({ type: 'success', message: 'Rendez-vous créé avec succès' });
      setTimeout(() => setAlert(null), 3000);
    }
    return result;
  };

  // Modification d'un rendez-vous
  const handleUpdate = async (data) => {
    const result = await updateAppointment(selectedAppointment.id, data);
    if (result.success) {
      handleCloseModal();
      setAlert({ type: 'success', message: 'Rendez-vous modifié avec succès' });
      setTimeout(() => setAlert(null), 3000);
    }
    return result;
  };

  // Fermeture du modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
    setSelectedAppointment(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <CalendarIcon className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Planning</h1>
            </div>
            <button
              onClick={() => {
                setSelectedDate(null);
                setSelectedAppointment(null);
                setIsModalOpen(true);
              }}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-5 w-5" />
              <span>Nouveau Rendez-vous</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alertes */}
        {alert && (
          <div className="mb-4">
            <Alert type={alert.type} onClose={() => setAlert(null)}>
              {alert.message}
            </Alert>
          </div>
        )}

        {error && (
          <div className="mb-4">
            <Alert type="error" onClose={() => setAlert(null)}>
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </div>
            </Alert>
          </div>
        )}

        {/* Légende */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Légende des statuts</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-blue-600"></div>
              <span className="text-sm text-gray-600">Prévu</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-green-600"></div>
              <span className="text-sm text-gray-600">Terminé</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-red-600"></div>
              <span className="text-sm text-gray-600">Annulé</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded bg-orange-600"></div>
              <span className="text-sm text-gray-600">Absent</span>
            </div>
          </div>
        </div>

        {/* Calendrier */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {loading ? (
            <div className="flex justify-center items-center h-96">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="timeGridWeek"
              locale={frLocale}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay',
              }}
              buttonText={{
                today: "Aujourd'hui",
                month: 'Mois',
                week: 'Semaine',
                day: 'Jour',
              }}
              events={events}
              editable={false}
              selectable={true}
              selectMirror={true}
              dayMaxEvents={true}
              weekends={true}
              dateClick={handleDateClick}
              eventClick={handleEventClick}
              slotMinTime="08:00:00"
              slotMaxTime="20:00:00"
              allDaySlot={false}
              height="auto"
              slotDuration="00:15:00"
              eventTimeFormat={{
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              }}
              // Style personnalisé
              eventClassNames="cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Modal de création/modification */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedAppointment ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous'}
      >
        <AppointmentForm
          appointment={selectedAppointment}
          initialDate={selectedDate}
          onSubmit={selectedAppointment ? handleUpdate : handleCreate}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Planning;
