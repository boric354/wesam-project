<?php
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    DB::unprepared("
        CREATE TABLE students (
            id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            university VARCHAR(255) NOT NULL,
            major VARCHAR(255) NULL,
            graduation_year SMALLINT NULL,
            bio TEXT NULL,
            phone VARCHAR(20) NULL,
            linkedin_url VARCHAR(255) NULL,
            github_url VARCHAR(255) NULL,
            profile_photo VARCHAR(255) NULL,
            rating DECIMAL(3,2) DEFAULT 0.00,
            rating_count INT UNSIGNED DEFAULT 0,
            total_earnings DECIMAL(10,2) DEFAULT 0.00,
            is_suspended BOOLEAN DEFAULT FALSE,
            remember_token VARCHAR(100) NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );

        CREATE TABLE companies (
            id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            contact_person VARCHAR(255) NOT NULL,
            industry VARCHAR(255) NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            phone VARCHAR(20) NULL,
            logo VARCHAR(255) NULL,
            rating DECIMAL(3,2) DEFAULT 0.00,
            is_suspended BOOLEAN DEFAULT FALSE,
            remember_token VARCHAR(100) NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );

        CREATE TABLE tasks (
            id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            company_id BIGINT UNSIGNED NOT NULL,
            assigned_student_id BIGINT UNSIGNED NULL,
            title VARCHAR(255) NOT NULL,
            description TEXT NOT NULL,
            budget DECIMAL(10,2) NOT NULL,
            deadline DATE NOT NULL,
            level ENUM('beginner','intermediate','advanced') NOT NULL,
            status ENUM('draft','posted','active','submitted','approved','paid','cancelled') NOT NULL DEFAULT 'draft',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
            FOREIGN KEY (assigned_student_id) REFERENCES students(id) ON DELETE SET NULL
        );
	CREATE TABLE badges (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    icon VARCHAR(100) NOT NULL,
    criteria_key VARCHAR(100) NOT NULL UNIQUE,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE student_badges (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT UNSIGNED NOT NULL,
    badge_id BIGINT UNSIGNED NOT NULL,
    awarded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (badge_id) REFERENCES badges(id) ON DELETE CASCADE,
    UNIQUE KEY uq_student_badge (student_id, badge_id)
);

    ");
}

    /**
     * Reverse the migrations.
     */
 public function down(): void
{
    Schema::dropIfExists('student_badges'); // Drop this first
    Schema::dropIfExists('badges');
    Schema::dropIfExists('tasks');
    Schema::dropIfExists('companies');
    Schema::dropIfExists('students');
}
};
