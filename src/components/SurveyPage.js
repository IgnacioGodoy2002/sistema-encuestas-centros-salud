// components/SurveyPage.js
import React, { useState } from 'react';

function SurveyPage() {
  const [responses, setResponses] = useState(Array(10).fill(5)); // Array para respuestas de puntaje
  const [comment, setComment] = useState('');
  const preguntas = [
  "¿Cómo calificarías la atención recibida por el personal del centro de salud?",
  "¿Qué tan clara fue la información brindada durante la atención?",
  "¿Cómo calificarías el tiempo de espera antes de ser atendido?",
  "¿Qué tan conforme quedaste con la atención médica recibida?",
  "¿Cómo calificarías la limpieza y el estado general del establecimiento?",
  "¿Qué tan fácil fue solicitar o gestionar el turno?",
  "¿Cómo calificarías el trato y la amabilidad del personal administrativo?",
  "¿Qué tan conforme estás con la organización general del centro de salud?",
  "¿Qué tan seguro/a y acompañado/a te sentiste durante la atención?",
  "¿Qué probabilidad hay de que recomiendes este centro de salud a otra persona?"
];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se enviarán las respuestas a la API
    alert('Encuesta completada. Gracias por su participación.');
  };

  return (
    <div className="survey-container">
    <h2>Encuesta de satisfacción del paciente</h2>
    <form onSubmit={handleSubmit}>
      {[...Array(10)].map((_, i) => (
        <div key={i}>
          <label>{preguntas[i]}</label>
          <input
            type="number"
            min="1"
            max="10"
            value={responses[i]}
            onChange={(e) => {
              const updatedResponses = [...responses];
              updatedResponses[i] = e.target.value;
              setResponses(updatedResponses);
            }}
            required
          />
        </div>
      ))}
      <label>Comentario adicional sobre tu experiencia:</label>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button type="submit">Enviar Encuesta</button>
    </form>
  </div>
  );
}

export default SurveyPage;
