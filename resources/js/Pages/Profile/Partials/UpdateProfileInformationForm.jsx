import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';

const labelClass =
    '!text-[11px] !font-semibold !uppercase !tracking-[0.12em] !text-[var(--dash-muted)]';
const inputClass =
    '!mt-1.5 !block !w-full !min-w-0 !rounded-xl !border-[var(--dash-border)] !bg-[var(--dash-surface)] !px-3.5 !py-2.5 !text-sm !text-[var(--dash-text)] !shadow-none focus:!border-violet focus:!ring-2 focus:!ring-violet/20';
const buttonClass =
    '!h-10 !rounded-xl !border-0 !bg-violet !px-4 !text-sm !font-semibold !normal-case !tracking-normal !text-white hover:!bg-violet/90 focus:!ring-violet/30';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <section className={`min-w-0 ${className}`}>
            <form onSubmit={submit} className="min-w-0 space-y-5">
                <div className="min-w-0">
                    <InputLabel htmlFor="name" value="Name" className={labelClass} />

                    <TextInput
                        id="name"
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div className="min-w-0">
                    <InputLabel htmlFor="email" value="Email" className={labelClass} />

                    <TextInput
                        id="email"
                        type="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="min-w-0 break-words rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-2)] p-3 text-sm text-[var(--dash-text)]">
                        <p>
                            Your email address is unverified.{' '}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="font-semibold text-violet hover:underline focus:outline-none focus:ring-2 focus:ring-violet/30"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <p className="mt-2 font-medium text-emerald-600">
                                A new verification link has been sent to your email address.
                            </p>
                        )}
                    </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                    <PrimaryButton className={buttonClass} disabled={processing}>
                        Save changes
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-[var(--dash-muted)]">Saved.</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
