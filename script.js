const AUTO_REPLY = "Gracias por tu mensaje. Te responderemos a la brevedad.";

const state = {
  client: null,
  activeWorkerId: "noel",
  sessionWorkerId: null,
  editingSlotId: "",
  workers: [
    {
      id: "noel",
      username: "noel",
      password: "noel123",
      name: "Noel",
      role: "Especialista en uñas",
      image: "assets/noel.svg",
      description:
        "Se encarga de uñas de manos y pies, con foco en terminaciones prolijas, color y mantenimiento.",
      contact: "098 111 222",
      services: [
        { id: "manicura", name: "Manicura clásica", duration: "45 min", price: "$850" },
        { id: "pedicura", name: "Pedicura completa", duration: "60 min", price: "$1.100" },
        { id: "esmaltado", name: "Esmaltado semipermanente", duration: "50 min", price: "$950" },
        { id: "esculpidas", name: "Uñas esculpidas", duration: "110 min", price: "$1.900" },
        { id: "mantenimiento", name: "Mantenimiento de uñas", duration: "75 min", price: "$1.250" },
      ],
      promotions: [
        {
          id: "promo-noel-1",
          label: "20% OFF",
          title: "Manos perfectas",
          detail: "Manicura clásica + esmaltado semipermanente.",
          serviceId: "esmaltado",
        },
        {
          id: "promo-noel-2",
          label: "10% OFF",
          title: "Primera visita",
          detail: "Descuento de bienvenida en manicura o pedicura.",
          serviceId: "manicura",
        },
      ],
      schedule: [
        { id: "slot-n-1", date: "2026-05-11", time: "09:00", serviceIds: ["manicura", "esmaltado"], reservationId: "" },
        { id: "slot-n-2", date: "2026-05-11", time: "10:30", serviceIds: ["pedicura"], reservationId: "DEP-001" },
        { id: "slot-n-3", date: "2026-05-12", time: "11:00", serviceIds: ["esculpidas", "mantenimiento"], reservationId: "" },
        { id: "slot-n-4", date: "2026-05-14", time: "15:30", serviceIds: ["manicura", "pedicura"], reservationId: "" },
        { id: "slot-n-5", date: "2026-05-15", time: "17:00", serviceIds: ["mantenimiento"], reservationId: "" },
      ],
    },
    {
      id: "claudia",
      username: "claudia",
      password: "claudia123",
      name: "Claudia",
      role: "Especialista en depilación",
      image: "assets/claudia.svg",
      description:
        "Realiza depilación facial y corporal, priorizando higiene, comodidad y un trato cuidadoso.",
      contact: "",
      services: [
        { id: "facial", name: "Depilación facial", duration: "25 min", price: "$550" },
        { id: "piernas", name: "Piernas completas", duration: "50 min", price: "$1.150" },
        { id: "axilas", name: "Axilas", duration: "20 min", price: "$450" },
        { id: "cavado", name: "Cavado", duration: "35 min", price: "$750" },
        { id: "cuerpo", name: "Cuerpo completo", duration: "120 min", price: "$2.900" },
      ],
      promotions: [
        {
          id: "promo-claudia-1",
          label: "15% OFF",
          title: "Piernas + axilas",
          detail: "Combo de depilación corporal.",
          serviceId: "piernas",
        },
      ],
      schedule: [
        { id: "slot-c-1", date: "2026-05-11", time: "08:30", serviceIds: ["facial", "axilas"], reservationId: "" },
        { id: "slot-c-2", date: "2026-05-13", time: "09:00", serviceIds: ["piernas", "axilas"], reservationId: "" },
        { id: "slot-c-3", date: "2026-05-13", time: "13:00", serviceIds: ["cavado", "facial"], reservationId: "DEP-002" },
        { id: "slot-c-4", date: "2026-05-14", time: "17:30", serviceIds: ["cuerpo"], reservationId: "" },
        { id: "slot-c-5", date: "2026-05-16", time: "12:00", serviceIds: ["piernas", "cavado"], reservationId: "" },
      ],
    },
  ],
  reservations: [
    {
      id: "DEP-001",
      client: { name: "Lucía Gómez", email: "lucia@example.com", phone: "099 555 444" },
      workerId: "noel",
      serviceId: "pedicura",
      slotId: "slot-n-2",
      date: "2026-05-11",
      time: "10:30",
      status: "activa",
      message: "Prefiero tonos claros.",
    },
    {
      id: "DEP-002",
      client: { name: "Sofía Martín", email: "sofia@example.com", phone: "098 333 222" },
      workerId: "claudia",
      serviceId: "cavado",
      slotId: "slot-c-3",
      date: "2026-05-13",
      time: "13:00",
      status: "activa",
      message: "",
    },
    {
      id: "DEP-003",
      client: { name: "Ana Silva", email: "ana@example.com", phone: "091 777 888" },
      workerId: "noel",
      serviceId: "manicura",
      slotId: "",
      date: "2026-05-04",
      time: "14:00",
      status: "completada",
      message: "Servicio ya realizado.",
    },
  ],
  messages: [
    {
      id: "MSG-001",
      workerId: "claudia",
      client: { name: "Camila Rossi", email: "camila@example.com", phone: "092 444 111" },
      subject: "Consulta sobre depilación facial",
      text: "¿Se puede reservar para piel sensible?",
      autoReply: AUTO_REPLY,
      reply: "",
      status: "pendiente",
      createdAt: "2026-05-09 09:15",
      reservationId: "",
    },
  ],
  notifications: [],
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const makeId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

const getWorker = (workerId) => state.workers.find((worker) => worker.id === workerId);

const getService = (worker, serviceId) =>
  worker?.services.find((service) => service.id === serviceId);

const getSlot = (worker, slotId) => worker?.schedule.find((slot) => slot.id === slotId);

const formatDate = (date) =>
  new Intl.DateTimeFormat("es-UY", {
    weekday: "long",
    day: "2-digit",
    month: "short",
  }).format(new Date(`${date}T12:00:00`));

const formatClient = (client) => `${client.name} · ${client.email} · ${client.phone}`;

const sortedSlots = (worker) =>
  [...worker.schedule].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

const availableSlots = (worker, serviceId = "") =>
  sortedSlots(worker).filter(
    (slot) =>
      !slot.reservationId &&
      (!serviceId || slot.serviceIds.includes(serviceId))
  );

const statusClass = (status) => `status status-${status}`;

function refreshAll() {
  renderPromotions();
  renderServices();
  renderWorkerCards();
  renderWorkerDetail(getWorker(state.activeWorkerId));
  populateBookingWorkerSelect();
  populateMessageWorkerSelect();
  updateBookingControls();
  updateClientViews();
  renderReservations();
  renderClientMessages();
  renderDashboard();
}

function renderPromotions() {
  const cards = state.workers.flatMap((worker) =>
    worker.promotions.map((promo) => ({ ...promo, workerId: worker.id, workerName: worker.name }))
  );

  $("#promoGrid").innerHTML = cards
    .map(
      (promo) => `
        <article class="promo-card">
          <span class="promo-tag">${escapeHtml(promo.label)}</span>
          <h2 class="promo-title">${escapeHtml(promo.title)}</h2>
          <p>${escapeHtml(promo.detail)} <strong>${escapeHtml(promo.workerName)}</strong></p>
          <button
            class="button button-small"
            type="button"
            data-book-worker="${promo.workerId}"
            data-book-service="${promo.serviceId}"
          >
            Reservar promo
          </button>
        </article>
      `
    )
    .join("");
}

function renderServices() {
  $("#serviceGrid").innerHTML = state.workers
    .map(
      (worker) => `
        <article class="service-card">
          <h3>${escapeHtml(worker.role)} <span>${escapeHtml(worker.name)}</span></h3>
          <ul class="service-list">
            ${worker.services
              .map(
                (service) =>
                  `<li>${escapeHtml(service.name)} · ${escapeHtml(service.duration)} · ${escapeHtml(service.price)}</li>`
              )
              .join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderWorkerCards() {
  $("#workerCards").innerHTML = state.workers
    .map(
      (worker) => `
        <button
          class="worker-card ${worker.id === state.activeWorkerId ? "is-active" : ""}"
          type="button"
          data-worker-card="${worker.id}"
          aria-label="Ver servicios y horarios de ${escapeHtml(worker.name)}"
        >
          <img src="${escapeHtml(worker.image)}" alt="Imagen representativa de ${escapeHtml(worker.name)}" />
          <span>
            <strong>${escapeHtml(worker.name)}</strong>
            <p>${escapeHtml(worker.description)}</p>
          </span>
        </button>
      `
    )
    .join("");
}

function renderWorkerDetail(worker) {
  const slots = availableSlots(worker).slice(0, 8);

  $("#workerDetail").innerHTML = `
    <img src="${escapeHtml(worker.image)}" alt="Imagen de ${escapeHtml(worker.name)}" />
    <div class="detail-copy">
      <span class="detail-meta">${escapeHtml(worker.role)}</span>
      <h3>${escapeHtml(worker.name)}</h3>
      <p>${escapeHtml(worker.description)}</p>
      ${worker.contact ? `<p><strong>Contacto:</strong> ${escapeHtml(worker.contact)}</p>` : ""}

      <div>
        <strong>Servicios</strong>
        <div class="detail-services">
          ${worker.services
            .map((service) => `<span class="slot-pill">${escapeHtml(service.name)} · ${escapeHtml(service.price)}</span>`)
            .join("")}
        </div>
      </div>

      <div>
        <strong>Horarios disponibles cargados</strong>
        <div class="slot-row">
          ${
            slots.length
              ? slots
                  .map((slot) => {
                    const names = slot.serviceIds
                      .map((id) => getService(worker, id)?.name)
                      .filter(Boolean)
                      .join(", ");
                    return `<span class="slot-pill">${formatDate(slot.date)} · ${slot.time} · ${escapeHtml(names)}</span>`;
                  })
                  .join("")
              : `<span class="slot-pill">Sin horarios disponibles</span>`
          }
        </div>
      </div>

      <div class="card-actions">
        <button class="button" type="button" data-reserve-worker="${worker.id}">
          Reservar con ${escapeHtml(worker.name)}
        </button>
        <button class="button button-ghost" type="button" data-message-worker="${worker.id}">
          Enviar mensaje
        </button>
      </div>
    </div>
  `;
}

function updateClientViews() {
  const summary = $("#clientSummary");
  const bookingStatus = $("#bookingClientStatus");

  if (!state.client) {
    summary.textContent = "Todavía no hay un cliente registrado.";
    summary.classList.remove("is-ready");
    bookingStatus.textContent = "Registrá tus datos para activar la reserva.";
    bookingStatus.classList.remove("is-ready");
    return;
  }

  const text = formatClient(state.client);
  summary.textContent = `Cliente registrado: ${text}`;
  bookingStatus.textContent = `Reserva a nombre de ${text}`;
  summary.classList.add("is-ready");
  bookingStatus.classList.add("is-ready");
}

function populateBookingWorkerSelect() {
  $("#bookingWorker").innerHTML = state.workers
    .map((worker) => `<option value="${worker.id}">${escapeHtml(worker.name)}</option>`)
    .join("");
  $("#bookingWorker").value = state.activeWorkerId;
}

function populateMessageWorkerSelect() {
  $("#messageWorker").innerHTML = state.workers
    .map((worker) => `<option value="${worker.id}">${escapeHtml(worker.name)}</option>`)
    .join("");
  $("#messageWorker").value = state.activeWorkerId;
}

function updateBookingControls(preferredServiceId = "", preferredDate = "") {
  const worker = getWorker($("#bookingWorker").value || state.activeWorkerId);
  if (!worker) return;

  const serviceSelect = $("#bookingService");
  const dateSelect = $("#bookingDate");
  const availableServiceIds = new Set(availableSlots(worker).flatMap((slot) => slot.serviceIds));
  const services = worker.services.filter((service) => availableServiceIds.has(service.id));
  const selectedServiceId =
    services.find((service) => service.id === preferredServiceId)?.id ||
    services.find((service) => service.id === serviceSelect.value)?.id ||
    services[0]?.id ||
    "";

  serviceSelect.innerHTML = services.length
    ? services
        .map(
          (service) =>
            `<option value="${service.id}">${escapeHtml(service.name)} · ${escapeHtml(service.duration)} · ${escapeHtml(service.price)}</option>`
        )
        .join("")
    : `<option value="">Sin servicios disponibles</option>`;
  serviceSelect.value = selectedServiceId;

  const dates = [...new Set(availableSlots(worker, selectedServiceId).map((slot) => slot.date))].sort();
  const selectedDate =
    dates.includes(preferredDate) ? preferredDate : dates.includes(dateSelect.value) ? dateSelect.value : dates[0] || "";

  dateSelect.innerHTML = dates.length
    ? dates.map((date) => `<option value="${date}">${formatDate(date)}</option>`).join("")
    : `<option value="">Sin fechas disponibles</option>`;
  dateSelect.value = selectedDate;

  renderTimeSlots();
}

function renderTimeSlots() {
  const worker = getWorker($("#bookingWorker").value);
  const serviceId = $("#bookingService").value;
  const date = $("#bookingDate").value;
  const slots = availableSlots(worker, serviceId).filter((slot) => slot.date === date);

  $("#timeSlots").innerHTML = slots.length
    ? slots
        .map(
          (slot) => `
            <label class="time-option">
              <input type="radio" name="time" value="${slot.id}" required />
              <span>${slot.time}</span>
            </label>
          `
        )
        .join("")
    : `<p class="time-empty">No quedan horarios disponibles para esa fecha y servicio.</p>`;
}

function startBooking(workerId = state.activeWorkerId, serviceId = "") {
  state.activeWorkerId = workerId;
  populateBookingWorkerSelect();
  updateBookingControls(serviceId);
  renderWorkerCards();
  renderWorkerDetail(getWorker(workerId));

  if (!state.client) {
    $("#clientMessage").textContent = "Completá el registro para continuar con la reserva.";
    $("#clientMessage").classList.remove("is-success");
    $("#registro").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  $("#reservaciones").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderReservations() {
  const list = $("#reservationList");
  const reservations = [...state.reservations].sort((a, b) =>
    `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`)
  );

  list.innerHTML = reservations.length
    ? reservations.map(renderReservationItem).join("")
    : `<p class="time-empty">Todavía no hay reservas.</p>`;
}

function renderReservationItem(reservation) {
  const worker = getWorker(reservation.workerId);
  const service = getService(worker, reservation.serviceId);
  const canCancel = reservation.status === "activa";

  return `
    <article class="reservation-item">
      <div class="item-header">
        <strong>${escapeHtml(reservation.id)} · ${escapeHtml(worker?.name || "")}</strong>
        <span class="${statusClass(reservation.status)}">${escapeHtml(reservation.status)}</span>
      </div>
      <small>
        ${escapeHtml(service?.name || "")} · ${formatDate(reservation.date)} · ${escapeHtml(reservation.time)}
      </small>
      <p>${escapeHtml(formatClient(reservation.client))}</p>
      ${reservation.message ? `<p><strong>Mensaje:</strong> ${escapeHtml(reservation.message)}</p>` : ""}
      ${
        canCancel
          ? `
            <div class="inline-form">
              <input data-cancel-reason="${reservation.id}" type="text" placeholder="Motivo de cancelación opcional" />
              <button class="button button-small button-ghost" type="button" data-cancel-reservation="${reservation.id}">
                Cancelar
              </button>
            </div>
          `
          : ""
      }
    </article>
  `;
}

function renderReservationResult(reservation) {
  const worker = getWorker(reservation.workerId);
  const service = getService(worker, reservation.serviceId);
  const result = $("#reservationResult");

  result.classList.add("is-ready");
  result.innerHTML = `
    <strong>${escapeHtml(reservation.id)}</strong><br />
    ${escapeHtml(reservation.client.name)} reservó ${escapeHtml(service.name)} con
    ${escapeHtml(worker.name)} para ${formatDate(reservation.date)} a las ${escapeHtml(reservation.time)}.
  `;
}

function renderClientMessages() {
  const messages = state.client
    ? state.messages.filter((message) => message.client.email === state.client.email)
    : state.messages.slice(0, 2);

  $("#clientMessageList").innerHTML = messages.length
    ? messages
        .map((message) => {
          const worker = getWorker(message.workerId);
          return `
            <article class="reservation-item">
              <div class="item-header">
                <strong>${escapeHtml(message.subject)}</strong>
                <span class="${statusClass(message.status)}">${escapeHtml(message.status)}</span>
              </div>
              <small>Para ${escapeHtml(worker?.name || "")} · ${escapeHtml(message.createdAt)}</small>
              <p>${escapeHtml(message.text)}</p>
              <p><strong>Respuesta automática:</strong> ${escapeHtml(message.autoReply)}</p>
              ${message.reply ? `<p><strong>Respuesta:</strong> ${escapeHtml(message.reply)}</p>` : ""}
            </article>
          `;
        })
        .join("")
    : `<p class="time-empty">No hay mensajes para mostrar.</p>`;
}

function createMessage({ workerId, subject, text, reservationId = "", client = state.client }) {
  const message = {
    id: makeId("MSG"),
    workerId,
    client: { ...client },
    subject,
    text,
    autoReply: AUTO_REPLY,
    reply: "",
    status: "pendiente",
    createdAt: new Date().toLocaleString("es-UY", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }),
    reservationId,
  };

  state.messages.unshift(message);
  return message;
}

function cancelReservation(reservationId) {
  const reservation = state.reservations.find((item) => item.id === reservationId);
  if (!reservation || reservation.status !== "activa") return;

  const worker = getWorker(reservation.workerId);
  const slot = getSlot(worker, reservation.slotId);
  const reason = $(`[data-cancel-reason="${reservationId}"]`)?.value.trim();

  reservation.status = "cancelada";
  if (slot) slot.reservationId = "";

  createMessage({
    workerId: reservation.workerId,
    reservationId: reservation.id,
    client: reservation.client,
    subject: `Cancelación de reserva ${reservation.id}`,
    text: reason || "El cliente canceló la reserva desde la página.",
  });

  state.notifications.unshift({
    id: makeId("NOT"),
    workerId: reservation.workerId,
    text: `La reserva ${reservation.id} fue cancelada y el horario volvió a estar disponible.`,
  });

  refreshAll();
  $("#reservationResult").classList.remove("is-ready");
  $("#reservationResult").textContent = `La reserva ${reservation.id} fue cancelada. El horario volvió a estar disponible.`;
}

function handleClientSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  state.client = {
    name: $("#clientName").value.trim(),
    email: $("#clientEmail").value.trim(),
    phone: $("#clientPhone").value.trim(),
  };

  updateClientViews();
  renderClientMessages();
  $("#clientMessage").textContent = "Registro guardado correctamente.";
  $("#clientMessage").classList.add("is-success");
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const bookingMessage = $("#bookingMessage");
  bookingMessage.classList.remove("is-success");

  if (!state.client) {
    bookingMessage.textContent = "Primero registrá tus datos de cliente.";
    $("#registro").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (!form.reportValidity()) return;

  const selectedSlot = document.querySelector('input[name="time"]:checked');
  if (!selectedSlot) {
    bookingMessage.textContent = "Elegí uno de los horarios disponibles.";
    return;
  }

  const worker = getWorker($("#bookingWorker").value);
  const service = getService(worker, $("#bookingService").value);
  const slot = getSlot(worker, selectedSlot.value);

  if (!slot || slot.reservationId || !slot.serviceIds.includes(service.id)) {
    bookingMessage.textContent = "Ese horario ya no está disponible.";
    updateBookingControls(service.id, $("#bookingDate").value);
    return;
  }

  const reservation = {
    id: `DEP-${String(state.reservations.length + 1).padStart(3, "0")}`,
    client: { ...state.client },
    workerId: worker.id,
    serviceId: service.id,
    slotId: slot.id,
    date: slot.date,
    time: slot.time,
    status: "activa",
    message: $("#bookingNote").value.trim(),
  };

  slot.reservationId = reservation.id;
  state.reservations.unshift(reservation);

  if (reservation.message) {
    createMessage({
      workerId: worker.id,
      reservationId: reservation.id,
      subject: `Mensaje de reserva ${reservation.id}`,
      text: reservation.message,
    });
  }

  bookingMessage.textContent = "Reserva confirmada.";
  bookingMessage.classList.add("is-success");
  $("#bookingNote").value = "";
  renderReservationResult(reservation);
  refreshAll();
}

function handleMessageSubmit(event) {
  event.preventDefault();
  if (!state.client) {
    $("#messageFeedback").textContent = "Primero registrá tus datos de cliente.";
    $("#registro").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  createMessage({
    workerId: $("#messageWorker").value,
    subject: $("#messageSubject").value.trim(),
    text: $("#messageText").value.trim(),
  });

  $("#messageForm").reset();
  $("#messageWorker").value = state.activeWorkerId;
  $("#messageFeedback").textContent = AUTO_REPLY;
  $("#messageFeedback").classList.add("is-success");
  renderClientMessages();
  renderDashboard();
}

function handleWorkerLogin(event) {
  event.preventDefault();
  const username = $("#workerUser").value.trim().toLowerCase();
  const password = $("#workerPassword").value;
  const worker = state.workers.find(
    (item) => item.username === username && item.password === password
  );

  if (!worker) {
    $("#loginMessage").textContent = "Usuario o contraseña incorrectos.";
    $("#loginMessage").classList.remove("is-success");
    return;
  }

  state.sessionWorkerId = worker.id;
  state.editingSlotId = "";
  $("#loginMessage").textContent = "";
  $("#loginPanel").hidden = true;
  $("#workerDashboard").hidden = false;
  renderDashboard();
}

function renderDashboard() {
  const dashboard = $("#workerDashboard");
  if (!state.sessionWorkerId || dashboard.hidden) return;

  const worker = getWorker(state.sessionWorkerId);
  const workerReservations = state.reservations.filter((reservation) => reservation.workerId === worker.id);
  const workerMessages = state.messages.filter((message) => message.workerId === worker.id);
  const notifications = state.notifications.filter((notification) => notification.workerId === worker.id);
  const editingSlot = getSlot(worker, state.editingSlotId);

  dashboard.innerHTML = `
    <div class="dashboard-top">
      <div>
        <p class="eyebrow">Sesión activa</p>
        <h3>${escapeHtml(worker.name)}</h3>
      </div>
      <button class="button button-small button-ghost" type="button" data-worker-logout>
        Cerrar sesión
      </button>
    </div>

    <div class="management-grid">
      <section class="dash-panel">
        <h3>Perfil</h3>
        <form id="profileForm" class="compact-form">
          <label>Nombre <input id="profileName" value="${escapeHtml(worker.name)}" required /></label>
          <label>Foto <input id="profileImage" value="${escapeHtml(worker.image)}" required /></label>
          <label>Descripción <textarea id="profileDescription" rows="4" required>${escapeHtml(worker.description)}</textarea></label>
          <label>Contacto empresa <input id="profileContact" value="${escapeHtml(worker.contact)}" placeholder="Opcional" /></label>
          <button class="button button-small" type="submit">Guardar perfil</button>
        </form>
      </section>

      <section class="dash-panel">
        <h3>Servicios y precios</h3>
        <div class="mini-list">
          ${worker.services.map((service) => renderAdminService(worker, service)).join("")}
        </div>
        <form id="serviceForm" class="compact-form divider-form">
          <label>Servicio <input id="newServiceName" placeholder="Nuevo servicio" required /></label>
          <label>Duración <input id="newServiceDuration" placeholder="45 min" required /></label>
          <label>Precio <input id="newServicePrice" placeholder="$900" required /></label>
          <button class="button button-small" type="submit">Agregar servicio</button>
        </form>
      </section>

      <section class="dash-panel">
        <h3>Promociones</h3>
        <div class="mini-list">
          ${worker.promotions.map((promo) => renderAdminPromo(worker, promo)).join("")}
        </div>
        <form id="promoForm" class="compact-form divider-form">
          <label>Etiqueta <input id="newPromoLabel" placeholder="15% OFF" required /></label>
          <label>Título <input id="newPromoTitle" placeholder="Combo especial" required /></label>
          <label>Detalle <textarea id="newPromoDetail" rows="3" required></textarea></label>
          <label>Servicio <select id="newPromoService">${worker.services.map((service) => `<option value="${service.id}">${escapeHtml(service.name)}</option>`).join("")}</select></label>
          <button class="button button-small" type="submit">Agregar promo</button>
        </form>
      </section>

      <section class="dash-panel">
        <h3>Horarios dinámicos</h3>
        <form id="slotForm" class="compact-form">
          <input id="slotEditId" type="hidden" value="${escapeHtml(editingSlot?.id || "")}" />
          <label>Día <input id="slotDate" type="date" value="${escapeHtml(editingSlot?.date || "")}" required /></label>
          <label>Hora <input id="slotTime" type="time" value="${escapeHtml(editingSlot?.time || "")}" required /></label>
          <fieldset class="service-checks">
            <legend>Servicios disponibles en ese horario</legend>
            ${worker.services
              .map(
                (service) => `
                  <label>
                    <input
                      type="checkbox"
                      name="slotServices"
                      value="${service.id}"
                      ${editingSlot?.serviceIds.includes(service.id) ? "checked" : ""}
                    />
                    ${escapeHtml(service.name)}
                  </label>
                `
              )
              .join("")}
          </fieldset>
          <button class="button button-small" type="submit">
            ${editingSlot ? "Guardar cambios" : "Agregar horario"}
          </button>
        </form>
        <div class="mini-list slot-admin-list">
          ${sortedSlots(worker).map((slot) => renderAdminSlot(worker, slot)).join("")}
        </div>
      </section>

      <section class="dash-panel">
        <h3>Reservas recibidas</h3>
        <div class="mini-list">
          ${
            workerReservations.length
              ? workerReservations.map((reservation) => renderAdminReservation(worker, reservation)).join("")
              : `<p class="time-empty">No hay reservas para esta trabajadora.</p>`
          }
        </div>
      </section>

      <section class="dash-panel">
        <h3>Mensajes</h3>
        ${
          notifications.length
            ? `<div class="notification-list">${notifications.map((item) => `<p>${escapeHtml(item.text)}</p>`).join("")}</div>`
            : ""
        }
        <div class="mini-list">
          ${
            workerMessages.length
              ? workerMessages.map((message) => renderAdminMessage(worker, message)).join("")
              : `<p class="time-empty">No hay mensajes para esta trabajadora.</p>`
          }
        </div>
      </section>
    </div>
  `;
}

function renderAdminService(worker, service) {
  return `
    <article class="mini-card">
      <input data-service-name="${service.id}" value="${escapeHtml(service.name)}" />
      <input data-service-duration="${service.id}" value="${escapeHtml(service.duration)}" />
      <input data-service-price="${service.id}" value="${escapeHtml(service.price)}" />
      <div class="inline-actions">
        <button class="button button-small" type="button" data-save-service="${service.id}">Guardar</button>
        <button class="button button-small button-ghost" type="button" data-delete-service="${service.id}">Eliminar</button>
      </div>
    </article>
  `;
}

function renderAdminPromo(worker, promo) {
  return `
    <article class="mini-card">
      <strong>${escapeHtml(promo.label)} · ${escapeHtml(promo.title)}</strong>
      <small>${escapeHtml(promo.detail)}</small>
      <button class="button button-small button-ghost" type="button" data-delete-promo="${promo.id}">Eliminar</button>
    </article>
  `;
}

function renderAdminSlot(worker, slot) {
  const reserved = Boolean(slot.reservationId);
  const serviceNames = slot.serviceIds
    .map((id) => getService(worker, id)?.name)
    .filter(Boolean)
    .join(", ");

  return `
    <article class="mini-card">
      <div class="item-header">
        <strong>${formatDate(slot.date)} · ${escapeHtml(slot.time)}</strong>
        <span class="${reserved ? "status status-activa" : "status status-disponible"}">
          ${reserved ? "reservado" : "disponible"}
        </span>
      </div>
      <small>${escapeHtml(serviceNames)}</small>
      <div class="inline-actions">
        <button class="button button-small" type="button" data-edit-slot="${slot.id}" ${reserved ? "disabled" : ""}>Editar</button>
        <button class="button button-small button-ghost" type="button" data-delete-slot="${slot.id}" ${reserved ? "disabled" : ""}>Eliminar</button>
      </div>
    </article>
  `;
}

function renderAdminReservation(worker, reservation) {
  const service = getService(worker, reservation.serviceId);
  return `
    <article class="mini-card">
      <div class="item-header">
        <strong>${escapeHtml(reservation.id)}</strong>
        <span class="${statusClass(reservation.status)}">${escapeHtml(reservation.status)}</span>
      </div>
      <small>${escapeHtml(service?.name || "")} · ${formatDate(reservation.date)} · ${escapeHtml(reservation.time)}</small>
      <p>${escapeHtml(formatClient(reservation.client))}</p>
      ${reservation.message ? `<p><strong>Mensaje:</strong> ${escapeHtml(reservation.message)}</p>` : ""}
      ${
        reservation.status === "activa"
          ? `<button class="button button-small" type="button" data-complete-reservation="${reservation.id}">Marcar completada</button>`
          : ""
      }
    </article>
  `;
}

function renderAdminMessage(worker, message) {
  return `
    <article class="mini-card">
      <div class="item-header">
        <strong>${escapeHtml(message.subject)}</strong>
        <span class="${statusClass(message.status)}">${escapeHtml(message.status)}</span>
      </div>
      <small>${escapeHtml(formatClient(message.client))} · ${escapeHtml(message.createdAt)}</small>
      <p>${escapeHtml(message.text)}</p>
      <p><strong>Auto:</strong> ${escapeHtml(message.autoReply)}</p>
      ${message.reply ? `<p><strong>Respuesta enviada:</strong> ${escapeHtml(message.reply)}</p>` : ""}
      <textarea data-reply-text="${message.id}" rows="3" placeholder="Responder mensaje">${escapeHtml(message.reply)}</textarea>
      <button class="button button-small" type="button" data-send-reply="${message.id}">Responder</button>
    </article>
  `;
}

function saveProfile(event) {
  event.preventDefault();
  const worker = getWorker(state.sessionWorkerId);
  worker.name = $("#profileName").value.trim();
  worker.image = $("#profileImage").value.trim();
  worker.description = $("#profileDescription").value.trim();
  worker.contact = $("#profileContact").value.trim();
  refreshAll();
}

function saveService(serviceId) {
  const worker = getWorker(state.sessionWorkerId);
  const service = getService(worker, serviceId);
  service.name = $(`[data-service-name="${serviceId}"]`).value.trim();
  service.duration = $(`[data-service-duration="${serviceId}"]`).value.trim();
  service.price = $(`[data-service-price="${serviceId}"]`).value.trim();
  refreshAll();
}

function deleteService(serviceId) {
  const worker = getWorker(state.sessionWorkerId);
  const inUse = worker.schedule.some((slot) => slot.serviceIds.includes(serviceId)) ||
    state.reservations.some((reservation) => reservation.serviceId === serviceId);
  if (inUse) return;
  worker.services = worker.services.filter((service) => service.id !== serviceId);
  refreshAll();
}

function addService(event) {
  event.preventDefault();
  const worker = getWorker(state.sessionWorkerId);
  worker.services.push({
    id: makeId("service"),
    name: $("#newServiceName").value.trim(),
    duration: $("#newServiceDuration").value.trim(),
    price: $("#newServicePrice").value.trim(),
  });
  refreshAll();
}

function addPromo(event) {
  event.preventDefault();
  const worker = getWorker(state.sessionWorkerId);
  worker.promotions.push({
    id: makeId("promo"),
    label: $("#newPromoLabel").value.trim(),
    title: $("#newPromoTitle").value.trim(),
    detail: $("#newPromoDetail").value.trim(),
    serviceId: $("#newPromoService").value,
  });
  refreshAll();
}

function saveSlot(event) {
  event.preventDefault();
  const worker = getWorker(state.sessionWorkerId);
  const serviceIds = $$('input[name="slotServices"]:checked').map((input) => input.value);
  if (!serviceIds.length) return;

  const slotData = {
    date: $("#slotDate").value,
    time: $("#slotTime").value,
    serviceIds,
  };

  if (state.editingSlotId) {
    const slot = getSlot(worker, state.editingSlotId);
    if (slot && !slot.reservationId) Object.assign(slot, slotData);
  } else {
    worker.schedule.push({
      id: makeId("slot"),
      ...slotData,
      reservationId: "",
    });
  }

  state.editingSlotId = "";
  refreshAll();
}

function bindEvents() {
  $("#clientForm").addEventListener("submit", handleClientSubmit);
  $("#bookingForm").addEventListener("submit", handleBookingSubmit);
  $("#messageForm").addEventListener("submit", handleMessageSubmit);
  $("#workerLoginForm").addEventListener("submit", handleWorkerLogin);

  $("#bookingWorker").addEventListener("change", (event) => {
    state.activeWorkerId = event.target.value;
    renderWorkerCards();
    renderWorkerDetail(getWorker(state.activeWorkerId));
    updateBookingControls();
  });
  $("#bookingService").addEventListener("change", () => updateBookingControls($("#bookingService").value));
  $("#bookingDate").addEventListener("change", renderTimeSlots);

  document.addEventListener("submit", (event) => {
    if (event.target.id === "profileForm") saveProfile(event);
    if (event.target.id === "serviceForm") addService(event);
    if (event.target.id === "promoForm") addPromo(event);
    if (event.target.id === "slotForm") saveSlot(event);
  });

  document.addEventListener("click", (event) => {
    const workerCard = event.target.closest("[data-worker-card]");
    const reserveButton = event.target.closest("[data-reserve-worker]");
    const promoButton = event.target.closest("[data-book-worker]");
    const messageButton = event.target.closest("[data-message-worker]");
    const cancelButton = event.target.closest("[data-cancel-reservation]");
    const logoutButton = event.target.closest("[data-worker-logout]");
    const saveServiceButton = event.target.closest("[data-save-service]");
    const deleteServiceButton = event.target.closest("[data-delete-service]");
    const deletePromoButton = event.target.closest("[data-delete-promo]");
    const editSlotButton = event.target.closest("[data-edit-slot]");
    const deleteSlotButton = event.target.closest("[data-delete-slot]");
    const completeButton = event.target.closest("[data-complete-reservation]");
    const replyButton = event.target.closest("[data-send-reply]");

    if (workerCard) {
      state.activeWorkerId = workerCard.dataset.workerCard;
      renderWorkerCards();
      renderWorkerDetail(getWorker(state.activeWorkerId));
      populateMessageWorkerSelect();
      $("#workerDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (reserveButton) startBooking(reserveButton.dataset.reserveWorker);
    if (promoButton) startBooking(promoButton.dataset.bookWorker, promoButton.dataset.bookService);

    if (messageButton) {
      state.activeWorkerId = messageButton.dataset.messageWorker;
      populateMessageWorkerSelect();
      $("#mensajes").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (cancelButton) cancelReservation(cancelButton.dataset.cancelReservation);

    if (logoutButton) {
      state.sessionWorkerId = null;
      state.editingSlotId = "";
      $("#workerDashboard").hidden = true;
      $("#loginPanel").hidden = false;
      $("#workerLoginForm").reset();
    }

    if (saveServiceButton) saveService(saveServiceButton.dataset.saveService);
    if (deleteServiceButton) deleteService(deleteServiceButton.dataset.deleteService);

    if (deletePromoButton) {
      const worker = getWorker(state.sessionWorkerId);
      worker.promotions = worker.promotions.filter((promo) => promo.id !== deletePromoButton.dataset.deletePromo);
      refreshAll();
    }

    if (editSlotButton) {
      state.editingSlotId = editSlotButton.dataset.editSlot;
      renderDashboard();
    }

    if (deleteSlotButton) {
      const worker = getWorker(state.sessionWorkerId);
      worker.schedule = worker.schedule.filter((slot) => slot.id !== deleteSlotButton.dataset.deleteSlot);
      refreshAll();
    }

    if (completeButton) {
      const reservation = state.reservations.find((item) => item.id === completeButton.dataset.completeReservation);
      if (reservation) reservation.status = "completada";
      refreshAll();
    }

    if (replyButton) {
      const message = state.messages.find((item) => item.id === replyButton.dataset.sendReply);
      const reply = $(`[data-reply-text="${message.id}"]`)?.value.trim();
      if (message && reply) {
        message.reply = reply;
        message.status = "respondido";
        refreshAll();
      }
    }
  });
}

function init() {
  refreshAll();
  bindEvents();
}

init();
