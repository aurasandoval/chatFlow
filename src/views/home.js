export function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <section>
      <h2>Bienvenido a ChatFlow 👋</h2>
      <p>La plataforma de mensajería que tu equipo va a querer usar.</p>
      <p>Navegá a <strong>Chat</strong> para ver tus conversaciones, sin perder nada en el camino.</p>
    </section>
  `;
}