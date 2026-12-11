import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';
import styled from 'styled-components';

import { EMAILJS, RECAPTCHA_SITE_KEY } from '../data/contact';

const emptyValues = { name: "", email: "", message: "" };

export const ContactUs = () => {
  const form = useRef();
  const recaptcha = useRef();
  const [formValues, setFormValues] = useState(emptyValues);
  const [sending, setSending] = useState(false);

  const update = (field) => (e) =>
    setFormValues({ ...formValues, [field]: e.target.value });

  const sendEmail = (e) => {
    e.preventDefault();

    // The reCAPTCHA widget puts its token in a hidden "g-recaptcha-response"
    // field inside the form; EmailJS verifies it on its server when
    // reCAPTCHA is enabled in the template settings.
    if (RECAPTCHA_SITE_KEY && !recaptcha.current?.getValue()) {
      alert("Please confirm that you are not a robot.");
      return;
    }

    setSending(true);
    emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, EMAILJS.publicKey)
    .then((result) => {
        console.log(result.text);
        alert("Your message has been sent successfully");
        setFormValues(emptyValues);
    }, (error) => {
        console.log(error.text);
        alert("Sorry, your message could not be sent. Please try again or email me directly.");
    })
    .finally(() => {
        recaptcha.current?.reset();
        setSending(false);
    });
  };

  return (
    <StyledContactForm>
        <form ref={form} onSubmit={sendEmail}>
        {/* Extra fields for the default EmailJS template ({{to_name}}, {{from_name}}, {{reply_to}}) */}
        <input type="hidden" name="to_name" value="Uluc" />
        <input type="hidden" name="from_name" value={formValues.name} />
        <input type="hidden" name="reply_to" value={formValues.email} />
        <label>Name</label>
        <input type="text" name="user_name" value={formValues.name} required
          onChange={update("name")} />
        <label>Email</label>
        <input type="email" name="user_email" value={formValues.email} required
          onChange={update("email")} />
        <label>Message</label>
        <textarea name="message" value={formValues.message} required
          onChange={update("message")} />
        {RECAPTCHA_SITE_KEY && (
          <div className="recaptcha">
            <ReCAPTCHA ref={recaptcha} sitekey={RECAPTCHA_SITE_KEY} />
          </div>
        )}
        <input type="submit" value={sending ? "Sending..." : "Send"} disabled={sending} />
        </form>
    </StyledContactForm>
  );
};
export default ContactUs



// Styles
const StyledContactForm = styled.div`


  form {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    width: 100%;
    font-size: 16px;

    input {
      width: 100%;
      height: 35px;
      padding: 7px;
      outline: none;
      border-radius: 5px;
      border: 1px solid rgb(220, 220, 220);

      &:focus {
        border: 2px solid var(--link-color);
      }
    }

    textarea {
      max-width: 100%;
      min-width: 100%;
      width: 100%;
      max-height: 100px;
      min-height: 100px;
      padding: 7px;
      outline: none;
      border-radius: 5px;
      border: 1px solid rgb(220, 220, 220);

      &:focus {
        border: 2px solid var(--link-color);
      }
    }

    label {
      margin-top: 1rem;
    }

    .recaptcha {
      margin-top: 1rem;
    }

    input[type="submit"] {
      margin-top: 2rem;
      cursor: pointer;
      background: #6DA4AA;
      color: white;
      border: none;

      &:disabled {
        opacity: 0.6;
        cursor: default;
      }
    }
  }
`;