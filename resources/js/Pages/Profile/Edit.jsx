import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageHeader from '@/Components/dashboard/PageHeader';
import Panel from '@/Components/dashboard/Panel';
import { Head } from '@inertiajs/react';
import { KeyRound, ShieldAlert, UserRound } from 'lucide-react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout>
            <Head title="Profile" />

            <div className="min-w-0 space-y-6">
                <PageHeader
                    eyebrow="Account settings"
                    title="Profile & security"
                    description="Manage your personal details, password, and account access."
                    breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Profile' }]}
                />

                <div className="grid min-w-0 gap-5 xl:grid-cols-2">
                    <Panel
                        className="min-w-0"
                        title="Profile information"
                        description="Keep your name and email address up to date."
                        action={
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet/[0.08] text-violet">
                                <UserRound className="h-4 w-4" />
                            </span>
                        }
                        bodyClassName="p-5 sm:p-6"
                    >
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="min-w-0"
                        />
                    </Panel>

                    <Panel
                        className="min-w-0"
                        title="Password"
                        description="Use a strong password you do not use elsewhere."
                        action={
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f7ecd2] text-[#a47a22]">
                                <KeyRound className="h-4 w-4" />
                            </span>
                        }
                        bodyClassName="p-5 sm:p-6"
                    >
                        <UpdatePasswordForm className="min-w-0" />
                    </Panel>
                </div>

                <Panel
                    className="min-w-0 !border-danger/25"
                    title="Delete account"
                    description="Permanently remove your account and its data."
                    action={
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-danger/[0.08] text-danger">
                            <ShieldAlert className="h-4 w-4" />
                        </span>
                    }
                    bodyClassName="p-5 sm:p-6"
                >
                    <DeleteUserForm className="min-w-0" />
                </Panel>
            </div>
        </AuthenticatedLayout>
    );
}
