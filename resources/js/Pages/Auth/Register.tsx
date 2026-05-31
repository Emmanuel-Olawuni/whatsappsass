import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        business_name: '',
        phone_number: '',
        location: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Create Your Account
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Join us today and get started
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-1">
                    <div>
                        <InputLabel htmlFor="name" value="Full Name" />

                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            autoComplete="name"
                            isFocused={true}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            placeholder="John Doe"
                        />

                        <InputError message={errors.name} className="mt-1.5" />
                    </div>

                    <div>
                        <InputLabel htmlFor="email" value="Email Address" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            autoComplete="username"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            placeholder="you@example.com"
                        />

                        <InputError message={errors.email} className="mt-1.5" />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <InputLabel htmlFor="business_name">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Business Name{' '}
                                <span className="text-xs font-normal text-gray-400">
                                    (Optional)
                                </span>
                            </span>
                        </InputLabel>

                        <TextInput
                            id="business_name"
                            type="text"
                            name="business_name"
                            value={data.business_name}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            onChange={(e) =>
                                setData('business_name', e.target.value)
                            }
                            placeholder="Your Company Ltd."
                        />
                    </div>

                    <div>
                        <InputLabel htmlFor="phone_number">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Phone Number{' '}
                                <span className="text-xs font-normal text-gray-400">
                                    (Optional)
                                </span>
                            </span>
                        </InputLabel>

                        <TextInput
                            id="phone_number"
                            type="tel"
                            name="phone_number"
                            value={data.phone_number}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            onChange={(e) =>
                                setData('phone_number', e.target.value)
                            }
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>
                </div>

                <div>
                    <InputLabel htmlFor="location">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Location{' '}
                            <span className="text-xs font-normal text-gray-400">
                                (Optional)
                            </span>
                        </span>
                    </InputLabel>

                    <TextInput
                        id="location"
                        type="text"
                        name="location"
                        value={data.location}
                        className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                        onChange={(e) => setData('location', e.target.value)}
                        placeholder="City, Country"
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <InputLabel htmlFor="password" value="Password" />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            autoComplete="new-password"
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            required
                            placeholder="Create a strong password"
                        />

                        <InputError
                            message={errors.password}
                            className="mt-1.5"
                        />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Confirm Password"
                        />

                        <TextInput
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:border-transparent focus:ring-2 focus:ring-indigo-500 dark:border-gray-600"
                            autoComplete="new-password"
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                            required
                            placeholder="Confirm your password"
                        />

                        <InputError
                            message={errors.password_confirmation}
                            className="mt-1.5"
                        />
                    </div>
                </div>

                <PrimaryButton
                    className="w-full justify-center bg-gradient-to-r from-indigo-600 to-purple-600 py-2.5 hover:from-indigo-700 hover:to-purple-700"
                    disabled={processing}
                >
                    {processing ? 'Creating Account...' : 'Create Account'}
                </PrimaryButton>

                <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <Link
                        href={route('login')}
                        className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
                    >
                        Sign in
                    </Link>
                </p>
            </form>
        </GuestLayout>
    );
}
