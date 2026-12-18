import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

const inputClass =
    '!mt-2 !block !w-full !min-w-0 !rounded-xl !border-[var(--dash-border)] !bg-[var(--dash-surface-2)] !px-3.5 !py-2.5 !text-sm !text-[var(--dash-text)] !shadow-none placeholder:!text-[var(--dash-muted)] focus:!border-danger focus:!ring-2 focus:!ring-danger/20';
const dangerButtonClass =
    '!h-10 !rounded-xl !border-0 !bg-danger !px-4 !text-sm !font-semibold !normal-case !tracking-normal !text-white hover:!bg-danger/90 focus:!ring-danger/30';
const secondaryButtonClass =
    '!h-10 !rounded-xl !border-[var(--dash-border)] !bg-[var(--dash-surface-2)] !px-4 !text-sm !font-semibold !normal-case !tracking-normal !text-[var(--dash-text)] hover:!bg-[var(--dash-hover)] focus:!ring-danger/20';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    return (
        <section className={`min-w-0 ${className}`}>
            <div className="flex flex-wrap items-center gap-3">
                <DangerButton
                    type="button"
                    className={dangerButtonClass}
                    onClick={confirmUserDeletion}
                >
                    Delete account
                </DangerButton>

                <p className="min-w-0 flex-1 text-xs leading-relaxed text-[var(--dash-muted)]">
                    This permanently removes your account and its data.
                </p>
            </div>

            <Modal
                show={confirmingUserDeletion}
                onClose={closeModal}
                maxWidth="lg"
                panelClassName="!rounded-2xl !border !border-[var(--dash-border)] !bg-[var(--dash-surface)] !text-[var(--dash-text)]"
            >
                <form onSubmit={deleteUser} className="min-w-0 p-5 sm:p-6">
                    <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[var(--dash-text)]">
                            Delete your account?
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--dash-muted)]">
                            Once your account is deleted, all of its resources
                            and data will be permanently removed. Enter your
                            password to confirm.
                        </p>

                        <div className="mt-5 min-w-0">
                            <InputLabel
                                htmlFor="password"
                                value="Password"
                                className="sr-only"
                            />

                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                className={inputClass}
                                isFocused
                                placeholder="Enter your password"
                            />

                            <InputError
                                message={errors.password}
                                className="mt-2 !text-danger"
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <SecondaryButton
                            className={secondaryButtonClass}
                            onClick={closeModal}
                        >
                            Cancel
                        </SecondaryButton>

                        <DangerButton
                            className={dangerButtonClass}
                            disabled={processing}
                        >
                            Permanently delete
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
