import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      {/* Etiqueta semántica para la navegación */}
      <Navbar />
      <main>
        {/* Etiqueta semántica para la cabecera principal */}
        <Header />
        <section className="booking-section" aria-labelledby="booking-title">
          <h2 id="booking-title">Reserva tu Mesa</h2>
          <BookingForm />
        </section>
      </main>
      {/* Etiqueta semántica para el pie de página */}
      <Footer />
    </div>
  );
}

export default App;