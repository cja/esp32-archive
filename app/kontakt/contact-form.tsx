"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <section className="form-success" role="status">
        <span>✓</span>
        <p className="eyebrow"><span /> Formulář funguje</p>
        <h2>Zpráva je připravená.</h2>
        <p>
          Tohle je ukázkový web, takže se zpráva nikam neodeslala. Formulář je
          validovaný a připravený k napojení na e‑mail nebo vlastní API endpoint.
        </p>
        <button className="button button-secondary" onClick={() => setSent(false)}>Napsat další</button>
      </section>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-grid">
        <label>Jméno<input required name="name" autoComplete="name" placeholder="Jan Novák" /></label>
        <label>E‑mail<input required type="email" name="email" autoComplete="email" placeholder="jan@example.cz" /></label>
      </div>
      <label>Téma
        <select name="topic" defaultValue="projekt">
          <option value="projekt">ESP32 projekt</option>
          <option value="lora">LoRa spojení</option>
          <option value="mqtt">MQTT / dashboard</option>
          <option value="other">Něco jiného</option>
        </select>
      </label>
      <label>Zpráva<textarea required name="message" rows={8} placeholder="Popiš hardware, problém a očekávaný výsledek…" /></label>
      <label className="check"><input required type="checkbox" /> <span>Souhlasím se zpracováním údajů pro vyřízení zprávy.</span></label>
      <button className="button button-primary" type="submit">Připravit zprávu <span>→</span></button>
      <small>Ukázkový formulář — bez napojeného e‑mailového backendu.</small>
    </form>
  );
}
