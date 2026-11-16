import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Phone, MapPin, Lock, MapPinned } from 'lucide-react';
import AuthShell from '../components/AuthShell';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.string().min(5, 'Address is required'),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const Field = ({ label, icon: Icon, error, children }) => (
  <div>
    <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
    <div className="relative">
      {Icon && <Icon className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />}
      {children}
    </div>
    {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
  </div>
);

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [locationError, setLocationError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      location: { lat: 23.8103, lng: 90.4125 }, // Default Dhaka
    },
  });

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setValue('location.lat', position.coords.latitude);
        setValue('location.lng', position.coords.longitude);
        setLocationError('');
      },
      (error) => {
        setLocationError('Unable to get location. Using default.');
        console.error(error);
      }
    );
  };

  const onSubmit = async (data) => {
    setRegisterError('');
    // eslint-disable-next-line no-unused-vars
    const { confirmPassword, ...userData } = data;
    const result = await registerUser(userData);
    if (result.success) {
      navigate('/');
    } else {
      setRegisterError(result.error || 'Registration failed');
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join your hyperlocal community in a minute."
      footer={
        <>
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Field label="Full name" icon={UserPlus} error={errors.name?.message}>
          <input {...register('name')} type="text" autoComplete="name" className="field pl-10" />
        </Field>

        <Field label="Email" icon={Mail} error={errors.email?.message}>
          <input {...register('email')} type="email" autoComplete="email" className="field pl-10" />
        </Field>

        <Field label="Phone" icon={Phone} error={errors.phone?.message}>
          <input {...register('phone')} type="tel" autoComplete="tel" className="field pl-10" />
        </Field>

        <Field label="Address" icon={MapPin} error={errors.address?.message}>
          <input {...register('address')} type="text" autoComplete="street-address" className="field pl-10" />
        </Field>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">Location (lat / lng)</label>
          <div className="flex gap-2">
            <input
              {...register('location.lat', { valueAsNumber: true })}
              type="number"
              step="any"
              placeholder="Latitude"
              className="field min-w-0"
            />
            <input
              {...register('location.lng', { valueAsNumber: true })}
              type="number"
              step="any"
              placeholder="Longitude"
              className="field min-w-0"
            />
            <button
              type="button"
              onClick={getCurrentLocation}
              title="Use my current location"
              aria-label="Use my current location"
              className="btn-secondary shrink-0 px-3"
            >
              <MapPinned className="h-5 w-5" />
            </button>
          </div>
          {locationError && <p className="mt-1.5 text-xs text-amber-600">{locationError}</p>}
          {errors.location?.lat && <p className="mt-1.5 text-xs text-red-600">Latitude required</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" icon={Lock} error={errors.password?.message}>
            <input {...register('password')} type="password" autoComplete="new-password" className="field pl-10" />
          </Field>
          <Field label="Confirm" icon={Lock} error={errors.confirmPassword?.message}>
            <input {...register('confirmPassword')} type="password" autoComplete="new-password" className="field pl-10" />
          </Field>
        </div>

        {registerError && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {registerError}
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  );
};

export default RegisterPage;