(() => {
  "use strict";

  // Способы оплаты. Чтобы добавить банк, допишите объект в этот массив:
  // { id, title, subtitle, provider }
  const PAYMENT_METHODS = [
    {
      id: "dushanbe-city",
      title: "Dushanbe City",
      subtitle: "Банк Душанбе Сити",
      provider: "dushanbe-city",
    },
    {
      id: "alif",
      title: "Alif",
      subtitle: "Alif Mobile",
      provider: "alif",
    },
    {
      id: "eskhata",
      title: "Eskhata",
      subtitle: "Банк Эсхата",
      provider: "eskhata",
    },
  ];

  // mode: "mock" проверяет интерфейс без списания денег.
  // mode: "live" — после того как будет указан адрес вашего API.
  const GATEWAY = {
    mode: "mock",
    currency: "TJS",
    baseUrl: "",
    // TODO: подключить API банка/шлюза — путь создания платежа, например "/v1/payments"
    createPath: "",
    // TODO: подключить API банка/шлюза — путь статуса, например "/v1/payments/{paymentId}"
    statusPath: "",
  };

  const payments = new Map();

  function methodById(methodId) {
    return PAYMENT_METHODS.find((method) => method.id === methodId) || null;
  }

  function assertMethod(methodId) {
    if (!methodById(methodId)) {
      throw new Error("Выберите способ оплаты");
    }
  }

  /**
   * Создаёт платёж.
   * request: { methodId, bookId, title, amount, currency }
   * Ответ: { paymentId, status, methodId, amount, currency, mode }
   */
  function createPayment(request) {
    assertMethod(request?.methodId);
    if (GATEWAY.mode === "mock") {
      return Promise.resolve(createMockPayment(request));
    }
    return createLivePayment(request);
  }

  function createMockPayment(request) {
    const paymentId = `mock_${Date.now().toString(36)}`;
    const record = {
      paymentId,
      status: "pending",
      methodId: request.methodId,
      bookId: request.bookId,
      title: request.title,
      amount: request.amount,
      currency: request.currency || GATEWAY.currency,
      mode: "mock",
      createdAt: Date.now(),
    };
    payments.set(paymentId, record);
    return { ...record };
  }

  async function createLivePayment(request) {
    // TODO: подключить API банка/шлюза.
    // Ожидаемый запрос: POST ${GATEWAY.baseUrl}${GATEWAY.createPath}
    // Тело: { methodId, provider, bookId, title, amount, currency }
    // Ответ шлюза нужно привести к { paymentId, status }.
    if (!GATEWAY.baseUrl || !GATEWAY.createPath) {
      throw new Error("Платёжный API не подключён. Укажите адрес в paymentService.js");
    }
    const method = methodById(request.methodId);
    const response = await fetch(`${GATEWAY.baseUrl}${GATEWAY.createPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        methodId: request.methodId,
        provider: method.provider,
        bookId: request.bookId,
        title: request.title,
        amount: request.amount,
        currency: request.currency || GATEWAY.currency,
      }),
    });
    if (!response.ok) {
      throw new Error("Банк не принял платёж");
    }
    const payload = await response.json();
    if (!payload.paymentId) {
      throw new Error("В ответе банка нет paymentId");
    }
    return {
      paymentId: String(payload.paymentId),
      status: payload.status || "pending",
      methodId: request.methodId,
      amount: request.amount,
      currency: request.currency || GATEWAY.currency,
      mode: "live",
    };
  }

  /**
   * Проверяет статус платежа.
   * Успех: status === "succeeded". Отказ: "failed". Ожидание: "pending".
   */
  function checkPaymentStatus(paymentId) {
    if (GATEWAY.mode === "mock") {
      return Promise.resolve(checkMockStatus(paymentId));
    }
    return checkLiveStatus(paymentId);
  }

  function checkMockStatus(paymentId) {
    const record = payments.get(paymentId);
    if (!record) {
      throw new Error("Платёж не найден");
    }
    if (Date.now() - record.createdAt >= 700) {
      record.status = "succeeded";
    }
    return { ...record };
  }

  async function checkLiveStatus(paymentId) {
    // TODO: подключить API банка/шлюза — опрос статуса по paymentId.
    if (!GATEWAY.baseUrl || !GATEWAY.statusPath) {
      throw new Error("Проверка статуса не подключена. Укажите statusPath в paymentService.js");
    }
    const path = GATEWAY.statusPath.replace("{paymentId}", encodeURIComponent(paymentId));
    const response = await fetch(`${GATEWAY.baseUrl}${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error("Не удалось проверить статус оплаты");
    }
    const payload = await response.json();
    return {
      paymentId,
      status: payload.status || "pending",
      mode: "live",
    };
  }

  window.AqlPayment = {
    methods: PAYMENT_METHODS,
    mode: GATEWAY.mode,
    currency: GATEWAY.currency,
    createPayment,
    checkPaymentStatus,
  };
})();
