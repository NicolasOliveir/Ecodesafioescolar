export interface StudentSummary {
    id: string;
    name: string;
    registrationNumber?: string;
    grade?: string;
}

export interface TeacherSummary {
    id: string;
    name: string;
    email?: string;
}

export interface ClassModel {
    id: string;
    name: string;
    grade?: string; // série ou ano
    year?: number;

    shift?: 'morning' | 'afternoon' | 'evening';

    teacher?: TeacherSummary;
    teacherId?: string;
    students?: StudentSummary[];
    studentIds?: string[];
    capacity?: number;
    active?: boolean;
    createdAt?: string; // ISO date
    updatedAt?: string; // ISO date
}
