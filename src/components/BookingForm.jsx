import React, { useState } from 'react';

const BookingForm = () => {
  // Estado del formulario
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '1',
    occasion: 'Cumpleaños'
  });

  // Estado de errores
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Horarios disponibles
  const availableTimes = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  const occasions = ['Cumpleaños', 'Aniversario', 'Compromiso', 'Otro'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Limpiar el error del campo al escribir
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Validación del formulario
  const validateForm = () => {
    const newErrors = {};
    const today = new Date().toISOString().split('T')[0];

    if (!formData.date) {
      newErrors.date = 'Por favor, selecciona una fecha.';
    } else if (formData.date < today) {
      newErrors.date = 'La fecha no puede ser en el pasado.';
    }

    if (!formData.time) {
      newErrors.time = 'Por favor, selecciona una hora.';
    }

    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = 'El número de comensales debe estar entre 1 y 10.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
      // Aquí iría la llamada a la API real
      console.log("Reserva confirmada:", formData);
    }
  };

  return (
    <div className="form-container">
      {isSubmitted && (
        <div className="success-message" role="alert" aria-live="polite">
          ¡Reserva realizada con éxito para {formData.guests} personas el {formData.date} a las {formData.time}!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Campo Fecha */}
        <div className="form-group">
          <label htmlFor="res-date">Elige la fecha:</label>
          <input 
            type="date" 
            id="res-date" 
            name="date" 
            value={formData.date} 
            onChange={handleChange}
            aria-required="true"
            aria-invalid={errors.date ? "true" : "false"}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && <span id="date-error" className="error-text" role="alert">{errors.date}</span>}
        </div>

        {/* Campo Hora */}
        <div className="form-group">
          <label htmlFor="res-time">Elige la hora:</label>
          <select 
            id="res-time" 
            name="time" 
            value={formData.time} 
            onChange={handleChange}
            aria-required="true"
            aria-invalid={errors.time ? "true" : "false"}
            aria-describedby={errors.time ? "time-error" : undefined}
          >
            <option value="">Selecciona una hora</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
          {errors.time && <span id="time-error" className="error-text" role="alert">{errors.time}</span>}
        </div>

        {/* Campo Comensales */}
        <div className="form-group">
          <label htmlFor="guests">Número de comensales:</label>
          <input 
            type="number" 
            id="guests" 
            name="guests" 
            min="1" 
            max="10" 
            value={formData.guests} 
            onChange={handleChange}
            aria-required="true"
            aria-invalid={errors.guests ? "true" : "false"}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          />
          {errors.guests && <span id="guests-error" className="error-text" role="alert">{errors.guests}</span>}
        </div>

        {/* Campo Ocasión */}
        <div className="form-group">
          <label htmlFor="occasion">Ocasión:</label>
          <select 
            id="occasion" 
            name="occasion" 
            value={formData.occasion} 
            onChange={handleChange}
          >
            {occasions.map((occ) => (
              <option key={occ} value={occ}>{occ}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-submit">Reservar Mesa</button>
      </form>
    </div>
  );
};

export default BookingForm;