import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

const labelClass =
    '!text-[11px] !font-semibold !uppercase !tracking-[0.12em] !text-[var(--dash-muted)]';
const inputClass =
    '!mt-1.5 !block !w-full !min-w-0 !rounded-xl !border-[var(--dash-border)] !bg-[var(--dash-surface)] !px-3.5 !py-2.5 !text-sm !text-[var(--dash-text)] !shadow-none placeholder:!text-[var(--dash-muted)] focus:!border-violet focus:!ring-2 focus:!ring-violet/20';
const buttonClass =
    '!h-10 !rounded-xl !border-0 !bg-violet !px-4 !text-sm !font-semibold !normal-case !tracking-normal !text-white hover:!bg-violet/90 focus:!ring-violet/30';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <section className={`min-w-0 ${className}`}>
            <form onSubmit={updatePassword} className="min-w-0 space-y-5">
                <div className="min-w-0">
                    <InputLabel
                        htmlFor="current_password"
                        value="Current password"
                        className={labelClass}
                    />

                    <TextInput
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) =>
                            setData('current_password', e.target.value)
                        }
                        type="password"
                        className={inputClass}
                        autoComplete="current-password"
                    />

                    <InputError
                        message={errors.current_password}
                        className="mt-2 !text-danger"
                    />
                </div>

                <div className="min-w-0">
                    <InputLabel
                        htmlFor="password"
                        value="New password"
                        className={labelClass}
                    />

                    <TextInput
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        type="password"
                        className={inputClass}
                        autoComplete="new-password"
                    />

                    <InputError
                        message={errors.password}
                        className="mt-2 !text-danger"
                    />
                </div>

                <div className="min-w-0">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirm new password"
                        className={labelClass}
                    />

                    <TextInput
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        type="password"
                        className={inputClass}
                        autoComplete="new-password"
                    />

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2 !text-danger"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <PrimaryButton className={buttonClass} disabled={processing}>
                        Update password
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-[var(--dash-muted)]">
                            Password updated.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
