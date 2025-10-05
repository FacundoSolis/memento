'use client';

import Image from 'next/image';
import errorIcon from 'public/assets/contact/desktop/icon-error.svg';
import * as Yup from 'yup';

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useState } from 'react';
import { PrimaryButton } from '@/components/base';
import { useAlertContext } from '@/data/AlertContext';
import { postContactMessage } from '@/utils';

export interface ContactInputsProps {
  name: string;
  email: string;
  message: string;
  phone: string;
  button?: string;
  placeholders?: {
    name: string;
    email: string;
    phone: string;
    message: string;
  };
}

export function ContactForm({ formInputs }: { formInputs: ContactInputsProps }) {
  const { onOpen } = useAlertContext();

  const ContactFormSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    message: Yup.string().min(20).max(200).required('Message is required'),
    phone: Yup.string()
      .matches(/^[\+]?[0-9\s\-\(\)]{7,15}$/, 'Invalid phone number format')
      .required('Phone number is required'),
  });

  const handleContactSubmit = async (
    values: ContactInputsProps,
    { setSubmitting }: FormikHelpers<ContactInputsProps>,
  ) => {
    try {
      console.log('Sending contact form with values:', values);
      const success = await postContactMessage(values);
      console.log('Form submission result:', success);
      if (success) {
        onOpen('success', 'Thank you for your message! We will be in touch soon.');
      } else {
        onOpen('error', 'Oops! Something went wrong. Please try again later.');
      }
      setSubmitting(false);
    } catch (error) {
      console.error('Form submission error:', error);
      onOpen('error', 'Oops! Something went wrong. Please try again later.');
      setSubmitting(false);
    }
  };
  const validateInput = (input: string, getFieldMeta: any) => {
    return !!(getFieldMeta(input).touched && !getFieldMeta(input).error);
  };
  return (
    <Formik
      initialValues={{ name: '', email: '', phone: '', message: '' }}
      validationSchema={ContactFormSchema}
      onSubmit={handleContactSubmit}
    >
      {({ isSubmitting, getFieldMeta }) => (
        <Form className="flex flex-col items-center justify-center gap-8 px-8 xl:items-start xl:pl-20 xl:flex-1">
          <InputControl>
            <label className="bg-transparent text-white" htmlFor="name">
              {formInputs.name}
            </label>
            <Field
              className={` h-5 bg-transparent text-white  border-b-2 border-transparent focus:outline-none  focus:border-white placeholder:text-white/60 placeholder:italic 
              ${validateInput('name', getFieldMeta) && 'border-white'}`}
              type="text"
              name="name"
              id="name"
              placeholder={formInputs.placeholders?.name || 'John Doe'}
            />
            <ErrorMessageWrapper input="name" />
          </InputControl>

          <InputControl>
            <label className="bg-transparent text-white" htmlFor="email">
              {formInputs.email}
            </label>
            <Field
              className={` h-5 bg-transparent text-white  border-b-2 border-transparent focus:outline-none  focus:border-white placeholder:text-white/60 placeholder:italic 
              ${validateInput('email', getFieldMeta) && 'border-white'}`}
              type="email"
              name="email"
              id="email"
              placeholder={formInputs.placeholders?.email || 'john@gmail.com'}
            />
            <ErrorMessageWrapper input="email" />
          </InputControl>

          <InputControl>
            <label className="bg-transparent text-white" htmlFor="phone">
              {formInputs.phone}
            </label>

            <Field
              className={` h-5 bg-transparent text-white  border-b-2 border-transparent focus:outline-none  focus:border-white placeholder:text-white/60 placeholder:italic 
              ${validateInput('phone', getFieldMeta) && 'border-white'}`}
              type="text"
              name="phone"
              id="phone"
              placeholder={formInputs.placeholders?.phone || '+34 600 123 456'}
            />
            <ErrorMessageWrapper input="phone" />
          </InputControl>

          <InputControl>
            <label className="bg-transparent text-white" htmlFor="message">
              {formInputs.message}
            </label>
            <Field
              as="textarea"
              className={`h-28 bg-transparent text-white  border-b-2 border-transparent focus:outline-none  focus:border-white placeholder:text-white/60 placeholder:italic 
              ${validateInput('message', getFieldMeta) && 'border-white'}`}
              id="message"
              name="message"
              placeholder={formInputs.placeholders?.message || '¿Cómo podemos ayudarte?'}
              cols={10}
              rows={10}
            />
            <ErrorMessageWrapper input="message" />
          </InputControl>

          <PrimaryButton onLight={false} classes={'ml-auto px-12'} type="submit">
            {isSubmitting ? 'Sending...' : formInputs.button}
          </PrimaryButton>
        </Form>
      )}
    </Formik>
  );
}

function InputControl({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative w-full flex flex-col gap-3 border-b-2 border-white/20 ${className}`}>
      {children}
    </div>
  );
}

function ErrorMessageWrapper({ input }: { input: string }) {
  return (
    <div className="text-white text-xs italic absolute bottom-2 right-0 flex gap-3 items-center">
      <ErrorMessage name={input}>
        {(msg) => (
          <>
            {' '}
            {msg} <Image src={errorIcon} alt="error icon" width={16} height={16} />
          </>
        )}
      </ErrorMessage>
    </div>
  );
}
