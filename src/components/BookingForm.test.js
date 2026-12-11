import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import BookingForm from './BookingForm';

describe('BookingForm Component', () => {
  test('renders the booking form with all fields', () => {
    render(<BookingForm />);
    
    expect(screen.getByLabelText(/Elige la fecha:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Elige la hora:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Número de comensales:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Ocasión:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Reservar Mesa/i })).toBeInTheDocument();
  });

  test('shows validation errors when submitting an empty form', () => {
    render(<BookingForm />);
    
    const submitBtn = screen.getByRole('button', { name: /Reservar Mesa/i });
    fireEvent.click(submitBtn);

    // Verifica que aparezcan los mensajes de error
    expect(screen.getByText(/Por favor, selecciona una fecha./i)).toBeInTheDocument();
    expect(screen.getByText(/Por favor, selecciona una hora./i)).toBeInTheDocument();
  });

  test('shows an error if the selected date is in the past', () => {
    render(<BookingForm />);
    
    const dateInput = screen.getByLabelText(/Elige la fecha:/i);
    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    
    const submitBtn = screen.getByRole('button', { name: /Reservar Mesa/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/La fecha no puede ser en el pasado./i)).toBeInTheDocument();
  });

  test('shows success message on valid submission', () => {
    render(<BookingForm />);
    
    // Rellenar el formulario válidamente
    fireEvent.change(screen.getByLabelText(/Elige la fecha:/i), { target: { value: '2030-12-31' } });
    fireEvent.change(screen.getByLabelText(/Elige la hora:/i), { target: { value: '19:00' } });
    
    const submitBtn = screen.getByRole('button', { name: /Reservar Mesa/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/¡Reserva realizada con éxito/i)).toBeInTheDocument();
  });
});