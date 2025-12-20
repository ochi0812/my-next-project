'use client';

import { useFormState } from 'react-dom';
import { createContactData } from '@/app/_actions/contact';
import styles from './index.module.css';

export default function ContactForm() {
  const [state, formAction, isPending] = useFormState(createContactData, null);

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.group}>
        <label htmlFor="lastname" className={styles.label}>
          姓 <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="lastname"
          name="lastname"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="firstname" className={styles.label}>
          名 <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="firstname"
          name="firstname"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="company" className={styles.label}>
          会社名 <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="email" className={styles.label}>
          メールアドレス <span className={styles.required}>*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="message" className={styles.label}>
          メッセージ <span className={styles.required}>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          className={styles.textarea}
          rows={6}
          required
        ></textarea>
      </div>

      {state?.status === 'error' && (
        <p className={styles.error}>{state.message}</p>
      )}

      {state?.status === 'success' && (
        <p className={styles.success}>お問い合わせありがとうございました</p>
      )}

      <button
        type="submit"
        className={styles.submit}
        disabled={isPending}
      >
        {isPending ? '送信中...' : '送信'}
      </button>
    </form>
  );
}
