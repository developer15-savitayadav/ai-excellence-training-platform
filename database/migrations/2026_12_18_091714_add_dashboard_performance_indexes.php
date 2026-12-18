<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $this->addIndex('enrollments', ['user_id'], 'enrollments_user_id_idx');
        $this->addIndex('enrollments', ['course_id'], 'enrollments_course_id_idx');
        $this->addIndex('enrollments', ['status'], 'enrollments_status_idx');
        $this->addIndex('enrollments', ['created_at'], 'enrollments_created_at_idx');
        $this->addIndex('enrollments', ['enrolled_at'], 'enrollments_enrolled_at_idx');
        $this->addIndex('enrollments', ['user_id', 'status'], 'enrollments_user_status_idx');
        $this->addIndex('enrollments', ['course_id', 'status'], 'enrollments_course_status_idx');

        $this->addIndex('enquiries', ['status'], 'enquiries_status_idx');
        $this->addIndex('enquiries', ['created_at'], 'enquiries_created_at_idx');
        $this->addIndex('enquiries', ['status', 'created_at'], 'enquiries_status_created_at_idx');

        $this->addIndex('certificates', ['user_id'], 'certificates_user_id_idx');
        $this->addIndex('certificates', ['course_id'], 'certificates_course_id_idx');
        $this->addIndex('certificates', ['status'], 'certificates_status_idx');
        $this->addIndex('certificates', ['created_at'], 'certificates_created_at_idx');
        $this->addIndex('certificates', ['issued_at'], 'certificates_issued_at_idx');
        $this->addIndex('certificates', ['user_id', 'course_id', 'status'], 'certificates_user_course_status_idx');

        $this->addIndex('courses', ['status'], 'courses_status_idx');
        $this->addIndex('courses', ['category'], 'courses_category_idx');
        $this->addIndex('courses', ['instructor_id'], 'courses_instructor_id_idx');

        $this->addIndex('users', ['role'], 'users_role_idx');
        $this->addIndex('users', ['created_at'], 'users_created_at_idx');
    }

    public function down(): void
    {
        $this->dropIndex('enrollments', 'enrollments_user_id_idx');
        $this->dropIndex('enrollments', 'enrollments_course_id_idx');
        $this->dropIndex('enrollments', 'enrollments_status_idx');
        $this->dropIndex('enrollments', 'enrollments_created_at_idx');
        $this->dropIndex('enrollments', 'enrollments_enrolled_at_idx');
        $this->dropIndex('enrollments', 'enrollments_user_status_idx');
        $this->dropIndex('enrollments', 'enrollments_course_status_idx');

        $this->dropIndex('enquiries', 'enquiries_status_idx');
        $this->dropIndex('enquiries', 'enquiries_created_at_idx');
        $this->dropIndex('enquiries', 'enquiries_status_created_at_idx');

        $this->dropIndex('certificates', 'certificates_user_id_idx');
        $this->dropIndex('certificates', 'certificates_course_id_idx');
        $this->dropIndex('certificates', 'certificates_status_idx');
        $this->dropIndex('certificates', 'certificates_created_at_idx');
        $this->dropIndex('certificates', 'certificates_issued_at_idx');
        $this->dropIndex('certificates', 'certificates_user_course_status_idx');

        $this->dropIndex('courses', 'courses_status_idx');
        $this->dropIndex('courses', 'courses_category_idx');
        $this->dropIndex('courses', 'courses_instructor_id_idx');

        $this->dropIndex('users', 'users_role_idx');
        $this->dropIndex('users', 'users_created_at_idx');
    }

    private function addIndex(string $table, array $columns, string $name): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        try {
            Schema::table($table, function (Blueprint $blueprint) use ($columns, $name) {
                $blueprint->index($columns, $name);
            });
        } catch (\Throwable) {
            // Index may already exist.
        }
    }

    private function dropIndex(string $table, string $name): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        try {
            Schema::table($table, function (Blueprint $blueprint) use ($name) {
                $blueprint->dropIndex($name);
            });
        } catch (\Throwable) {
            // Index may not exist.
        }
    }
};
