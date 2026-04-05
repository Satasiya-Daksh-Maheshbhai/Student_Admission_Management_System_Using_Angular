import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ProgramType = 'Degree' | 'Diploma' | 'D2D';
type CasteType = 'GEN' | 'OBC' | 'SC' | 'ST' | 'UC';
type GenderType = 'Male' | 'Female' | 'Other';
type FreeshipType = 'YES' | 'NO';
type OptionKey =
  | 'ADD'
  | 'VIEW'
  | 'BRANCH'
  | 'PROGRAM'
  | 'DELETE'
  | 'UPDATE'
  | 'SEARCH'
  | 'COUNT'
  | 'LIST_BRANCHES'
  | 'SORT'
  | 'FEES'
  | 'CASTE_SEARCH';

interface DegreeRule {
  branch: string;
  min12: number;
  fee: number;
}

interface DiplomaRule {
  branch: string;
  min10: number;
  fee: number;
}

interface D2DRule {
  branch: string;
  minDiploma: number;
  min10: number;
  fee: number;
}

interface StudentForm {
  studentId: string;
  studentName: string;
  gender: GenderType;
  caste: CasteType;
  freeshipCard: FreeshipType;
  programType: ProgramType;
  twelfthPercentage: number | null;
  tenthPercentage: number | null;
  diplomaPercentage: number | null;
  branch: string;
}

interface Student {
  studentId: string;
  studentName: string;
  gender: GenderType;
  caste: CasteType;
  freeshipCard: boolean;
  programType: ProgramType;
  twelfthPercentage: number | null;
  tenthPercentage: number | null;
  diplomaPercentage: number | null;
  branch: string;
  minimumCriteria: string;
  fee: number;
}

interface StudentsPayload {
  students: Student[];
}

const DEGREE_RULES: DegreeRule[] = [
  { branch: 'Computer Engineering', min12: 78, fee: 72500 },
  { branch: 'Information Technology', min12: 75, fee: 70000 },
  { branch: 'Artificial Intelligence & Data Science', min12: 82, fee: 75000 },
  { branch: 'Artificial Intelligence & Machine Learning', min12: 82, fee: 75000 },
  { branch: 'Electronics & Communication Engineering', min12: 72, fee: 65000 },
  { branch: 'Electrical Engineering', min12: 70, fee: 62500 },
  { branch: 'Mechanical Engineering', min12: 68, fee: 60000 },
  { branch: 'Civil Engineering', min12: 65, fee: 57500 },
  { branch: 'Chemical Engineering', min12: 64, fee: 60000 },
  { branch: 'Automobile Engineering', min12: 64, fee: 60000 },
  { branch: 'Mechatronics Engineering', min12: 70, fee: 67500 },
  { branch: 'Robotics Engineering', min12: 75, fee: 72500 },
  { branch: 'Biomedical Engineering', min12: 70, fee: 67500 },
  { branch: 'Environmental Engineering', min12: 62, fee: 55000 },
  { branch: 'Food Technology', min12: 62, fee: 57500 },
  { branch: 'Textile Engineering', min12: 60, fee: 52500 },
  { branch: 'Petroleum Engineering', min12: 68, fee: 67500 },
  { branch: 'Mining Engineering', min12: 58, fee: 52500 },
  { branch: 'Aeronautical Engineering', min12: 80, fee: 75000 },
  { branch: 'Aerospace Engineering', min12: 83, fee: 77500 },
];

const DIPLOMA_RULES: DiplomaRule[] = [
  { branch: 'Diploma Computer Engineering', min10: 82, fee: 42500 },
  { branch: 'Diploma Information Technology', min10: 80, fee: 41000 },
  { branch: 'Diploma Mechanical Engineering', min10: 70, fee: 35000 },
  { branch: 'Diploma Civil Engineering', min10: 68, fee: 34000 },
  { branch: 'Diploma Electrical Engineering', min10: 68, fee: 35000 },
  { branch: 'Diploma Electronics & Communication', min10: 70, fee: 36000 },
  { branch: 'Diploma Automobile Engineering', min10: 66, fee: 34000 },
  { branch: 'Diploma Chemical Engineering', min10: 65, fee: 35000 },
  { branch: 'Diploma Plastic Engineering', min10: 60, fee: 32500 },
  { branch: 'Diploma Textile Engineering', min10: 60, fee: 30000 },
  { branch: 'Diploma Mining Engineering', min10: 58, fee: 30000 },
  { branch: 'Diploma Mechatronics Engineering', min10: 72, fee: 37500 },
  { branch: 'Diploma Environmental Engineering', min10: 60, fee: 30000 },
  { branch: 'Diploma Metallurgy Engineering', min10: 58, fee: 31000 },
];

const D2D_RULES: D2DRule[] = [
  { branch: 'Computer Engineering', minDiploma: 75, min10: 70, fee: 70000 },
  { branch: 'Information Technology', minDiploma: 72, min10: 68, fee: 69000 },
  { branch: 'Mechanical Engineering', minDiploma: 68, min10: 65, fee: 59000 },
  { branch: 'Civil Engineering', minDiploma: 66, min10: 65, fee: 56000 },
  { branch: 'Electrical Engineering', minDiploma: 68, min10: 65, fee: 60000 },
  { branch: 'Electronics & Communication', minDiploma: 70, min10: 66, fee: 62500 },
  { branch: 'Automobile Engineering', minDiploma: 66, min10: 64, fee: 59000 },
  { branch: 'Chemical Engineering', minDiploma: 65, min10: 62, fee: 59000 },
  { branch: 'Mechatronics Engineering', minDiploma: 70, min10: 66, fee: 65000 },
];

function createStudentForm(): StudentForm {
  return {
    studentId: '',
    studentName: '',
    gender: 'Male',
    caste: 'GEN',
    freeshipCard: 'NO',
    programType: 'Degree',
    twelfthPercentage: null,
    tenthPercentage: null,
    diplomaPercentage: null,
    branch: DEGREE_RULES[0].branch,
  };
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly appTitle = 'Student Admission Management System';
  readonly studentsApiUrl = 'http://localhost:3000/api/students';

  readonly menuOptions: ReadonlyArray<{ key: OptionKey; label: string }> = [
    { key: 'ADD', label: 'O1. Add Student' },
    { key: 'VIEW', label: 'O2. View Students' },
    { key: 'BRANCH', label: 'O3. View Students by Branch' },
    { key: 'PROGRAM', label: 'O4. View Students by Program Type' },
    { key: 'DELETE', label: 'O5. Delete Student' },
    { key: 'UPDATE', label: 'O6. Update Student Information' },
    { key: 'SEARCH', label: 'O7. Search for a Student' },
    { key: 'COUNT', label: 'O8. Count Total Students' },
    { key: 'LIST_BRANCHES', label: 'O9. List All Branches' },
    { key: 'SORT', label: 'O10. Sort Students' },
    { key: 'FEES', label: 'O11. View Branch Fees' },
    { key: 'CASTE_SEARCH', label: 'O12. Search Student by Caste' },
  ];

  readonly castes: ReadonlyArray<CasteType> = ['GEN', 'OBC', 'SC', 'ST', 'UC'];
  readonly genders: ReadonlyArray<GenderType> = ['Male', 'Female', 'Other'];
  readonly freeshipOptions: ReadonlyArray<FreeshipType> = ['YES', 'NO'];
  readonly programTypes: ReadonlyArray<ProgramType> = ['Degree', 'Diploma', 'D2D'];
  readonly sortFields: ReadonlyArray<'studentId' | 'studentName' | 'branch' | 'fee'> = [
    'studentId',
    'studentName',
    'branch',
    'fee',
  ];

  readonly branchCatalog = [
    { program: 'Degree' as ProgramType, branches: DEGREE_RULES.map((rule) => rule.branch) },
    { program: 'Diploma' as ProgramType, branches: DIPLOMA_RULES.map((rule) => rule.branch) },
    { program: 'D2D' as ProgramType, branches: D2D_RULES.map((rule) => rule.branch) },
  ];

  readonly feeCatalog = [
    ...DEGREE_RULES.map((rule) => ({
      program: 'Degree' as ProgramType,
      branch: rule.branch,
      criteria: `12th >= ${rule.min12}%`,
      fee: rule.fee,
    })),
    ...DIPLOMA_RULES.map((rule) => ({
      program: 'Diploma' as ProgramType,
      branch: rule.branch,
      criteria: `10th >= ${rule.min10}%`,
      fee: rule.fee,
    })),
    ...D2D_RULES.map((rule) => ({
      program: 'D2D' as ProgramType,
      branch: rule.branch,
      criteria: `Diploma >= ${rule.minDiploma}%, 10th >= ${rule.min10}%`,
      fee: rule.fee,
    })),
  ];

  isLoggedIn = false;
  loginUsername = '';
  loginPassword = '';
  loginError = '';
  loginAttempts = 0;
  readonly maxLoginAttempts = 3;

  activeOption: OptionKey = 'ADD';

  students: Student[] = [];

  studentForm: StudentForm = createStudentForm();
  addStatusMessage = '';
  addStatusType: 'success' | 'error' | '' = '';

  branchFilter = '';
  programFilter: ProgramType = 'Degree';

  deleteId = '';
  deleteStatus = '';

  updateId = '';
  updateForm: StudentForm | null = null;
  updateStatus = '';

  searchMode: 'ID' | 'NAME' = 'ID';
  searchTerm = '';
  searchResults: Student[] = [];
  didSearch = false;

  casteFilter: CasteType = 'GEN';

  sortField: 'studentId' | 'studentName' | 'branch' | 'fee' = 'studentId';
  sortDirection: 'asc' | 'desc' = 'asc';

  storageStatus = 'Student file sync not started yet.';
  storageStatusType: 'success' | 'error' | '' = '';

  constructor() {
    void this.syncStudentsFromFile(false);
  }

  async onLogin(): Promise<void> {
    this.loginError = '';

    if (this.loginAttempts >= this.maxLoginAttempts) {
      this.loginError = 'Maximum 3 incorrect attempts reached. Login is locked.';
      return;
    }

    const validUsername = this.loginUsername.trim() === 'admin';
    const validPassword = this.loginPassword === 'admin123';

    if (validUsername && validPassword) {
      this.isLoggedIn = true;
      this.activeOption = 'ADD';
      this.loginError = '';
      this.loginPassword = '';
      await this.syncStudentsFromFile(true);
      return;
    }

    this.loginAttempts += 1;
    const remaining = this.maxLoginAttempts - this.loginAttempts;
    this.loginError =
      remaining > 0
        ? `Incorrect username or password. Remaining attempts: ${remaining}`
        : 'Incorrect username or password. Maximum attempts reached.';
  }

  logout(): void {
    this.isLoggedIn = false;
    this.loginUsername = '';
    this.loginPassword = '';
    this.loginError = '';
    this.loginAttempts = 0;
  }

  setActiveOption(option: OptionKey): void {
    this.activeOption = option;
    this.updateStatus = '';
    this.deleteStatus = '';
  }

  getBranchesByProgram(programType: ProgramType): string[] {
    if (programType === 'Degree') {
      return DEGREE_RULES.map((rule) => rule.branch);
    }
    if (programType === 'Diploma') {
      return DIPLOMA_RULES.map((rule) => rule.branch);
    }
    return D2D_RULES.map((rule) => rule.branch);
  }

  getAllBranches(): string[] {
    return [...new Set(this.branchCatalog.flatMap((catalog) => catalog.branches))];
  }

  onAddProgramChange(): void {
    const programBranches = this.getBranchesByProgram(this.studentForm.programType);
    this.studentForm.branch = programBranches[0] ?? '';
    this.clearIrrelevantMarks(this.studentForm);
  }

  async submitAddStudent(): Promise<void> {
    this.addStatusMessage = '';
    this.addStatusType = '';

    const result = this.validateAndBuildStudent(this.studentForm);

    if (!result.student) {
      this.addStatusType = 'error';
      this.addStatusMessage = result.error;
      return;
    }

    try {
      const response = await fetch(this.studentsApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.student),
      });

      if (!response.ok) {
        this.addStatusType = 'error';
        this.addStatusMessage = await this.readApiError(response, 'Unable to save student in file.');
        this.setStorageStatus(this.addStatusMessage, 'error');
        return;
      }

      this.students = [...this.students, result.student];
      this.addStatusType = 'success';
      this.addStatusMessage = `Student added successfully. Final fee: ${this.formatInr(result.student.fee)}.`;
      this.setStorageStatus('Student data saved to file successfully.', 'success');
      this.studentForm = createStudentForm();
    } catch {
      this.addStatusType = 'error';
      this.addStatusMessage =
        'Could not connect to file server. Start API using `npm start` so data can be saved.';
      this.setStorageStatus(this.addStatusMessage, 'error');
    }
  }

  async deleteStudent(): Promise<void> {
    const targetId = this.deleteId.trim().toLowerCase();
    if (!targetId) {
      this.deleteStatus = 'Enter Student ID to delete.';
      return;
    }

    try {
      const response = await fetch(`${this.studentsApiUrl}/${encodeURIComponent(this.deleteId.trim())}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        this.deleteStatus = await this.readApiError(response, 'Unable to delete student.');
        this.setStorageStatus(this.deleteStatus, 'error');
        return;
      }

      this.students = this.students.filter((student) => student.studentId.toLowerCase() !== targetId);
      this.deleteStatus = 'Student deleted successfully.';
      this.setStorageStatus('Student file updated successfully.', 'success');
      this.deleteId = '';
    } catch {
      this.deleteStatus = 'Could not connect to file server for delete operation.';
      this.setStorageStatus(this.deleteStatus, 'error');
    }
  }

  loadStudentForUpdate(): void {
    const selectedId = this.updateId.trim().toLowerCase();
    if (!selectedId) {
      this.updateStatus = 'Select a Student ID first.';
      return;
    }

    const student = this.students.find((item) => item.studentId.toLowerCase() === selectedId);
    if (!student) {
      this.updateForm = null;
      this.updateStatus = 'Student not found.';
      return;
    }

    this.updateForm = {
      studentId: student.studentId,
      studentName: student.studentName,
      gender: student.gender,
      caste: student.caste,
      freeshipCard: student.freeshipCard ? 'YES' : 'NO',
      programType: student.programType,
      twelfthPercentage: student.twelfthPercentage,
      tenthPercentage: student.tenthPercentage,
      diplomaPercentage: student.diplomaPercentage,
      branch: student.branch,
    };

    this.updateStatus = 'Student loaded. Update fields and save.';
  }

  onUpdateProgramChange(): void {
    if (!this.updateForm) {
      return;
    }

    const programBranches = this.getBranchesByProgram(this.updateForm.programType);
    this.updateForm.branch = programBranches[0] ?? '';
    this.clearIrrelevantMarks(this.updateForm);
  }

  async saveUpdatedStudent(): Promise<void> {
    if (!this.updateForm) {
      this.updateStatus = 'Load a student first.';
      return;
    }

    const idForUpdate = this.updateId.trim();
    const result = this.validateAndBuildStudent(this.updateForm, idForUpdate);
    if (!result.student) {
      this.updateStatus = result.error;
      return;
    }

    try {
      const response = await fetch(`${this.studentsApiUrl}/${encodeURIComponent(idForUpdate)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.student),
      });

      if (!response.ok) {
        this.updateStatus = await this.readApiError(response, 'Unable to update student.');
        this.setStorageStatus(this.updateStatus, 'error');
        return;
      }

      const index = this.students.findIndex(
        (student) => student.studentId.toLowerCase() === idForUpdate.toLowerCase(),
      );

      if (index >= 0) {
        const updated = [...this.students];
        updated[index] = result.student;
        this.students = updated;
      }

      this.updateStatus = `Student updated successfully. Final fee: ${this.formatInr(result.student.fee)}.`;
      this.setStorageStatus('Student file updated successfully.', 'success');
    } catch {
      this.updateStatus = 'Could not connect to file server for update operation.';
      this.setStorageStatus(this.updateStatus, 'error');
    }
  }

  searchStudents(): void {
    this.didSearch = true;
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      this.searchResults = [];
      return;
    }

    this.searchResults = this.students.filter((student) => {
      if (this.searchMode === 'ID') {
        return student.studentId.toLowerCase().includes(term);
      }
      return student.studentName.toLowerCase().includes(term);
    });
  }

  async syncStudentsFromFile(showError: boolean): Promise<void> {
    try {
      const response = await fetch(this.studentsApiUrl);

      if (!response.ok) {
        const message = await this.readApiError(response, 'Unable to fetch student file data.');
        if (showError) {
          this.setStorageStatus(message, 'error');
        }
        return;
      }

      const payload = (await response.json()) as StudentsPayload;
      this.students = Array.isArray(payload.students) ? payload.students : [];
      this.setStorageStatus(`Student file loaded. Records: ${this.students.length}.`, 'success');
    } catch {
      if (showError) {
        this.setStorageStatus(
          'File server not running. Start with `npm start` to keep data after restart.',
          'error',
        );
      }
    }
  }

  getStudentsByBranch(): Student[] {
    if (!this.branchFilter) {
      return [];
    }
    return this.students.filter((student) => student.branch === this.branchFilter);
  }

  getStudentsByProgramType(): Student[] {
    return this.students.filter((student) => student.programType === this.programFilter);
  }

  getStudentsByCaste(): Student[] {
    return this.students.filter((student) => student.caste === this.casteFilter);
  }

  getSortedStudents(): Student[] {
    const direction = this.sortDirection === 'asc' ? 1 : -1;

    return [...this.students].sort((a, b) => {
      if (this.sortField === 'fee') {
        return (a.fee - b.fee) * direction;
      }

      if (this.sortField === 'studentId') {
        const aAsNumber = Number(a.studentId);
        const bAsNumber = Number(b.studentId);
        if (!Number.isNaN(aAsNumber) && !Number.isNaN(bAsNumber)) {
          return (aAsNumber - bAsNumber) * direction;
        }
      }

      const left = String(a[this.sortField]).toLowerCase();
      const right = String(b[this.sortField]).toLowerCase();
      return left.localeCompare(right) * direction;
    });
  }

  formatInr(value: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  }

  downloadStudentPdf(student: Student): void {
    const safeId = this.sanitizeFileName(student.studentId || 'student');
    const lines = this.buildSingleStudentPdfLines(student);
    this.downloadPdfFile(`student-${safeId}.pdf`, lines);
  }

  downloadAllStudentsPdf(): void {
    const lines = this.buildAllStudentsPdfLines();
    this.downloadPdfFile('students-report.pdf', lines);
  }

  private async readApiError(response: Response, fallback: string): Promise<string> {
    try {
      const payload = (await response.json()) as { message?: string };
      return payload.message?.trim() || fallback;
    } catch {
      return fallback;
    }
  }

  private setStorageStatus(message: string, type: 'success' | 'error' | ''): void {
    this.storageStatus = message;
    this.storageStatusType = type;
  }

  private buildSingleStudentPdfLines(student: Student): string[] {
    const marks =
      student.programType === 'Degree'
        ? `12th: ${student.twelfthPercentage ?? 'N/A'}%`
        : student.programType === 'Diploma'
          ? `10th: ${student.tenthPercentage ?? 'N/A'}%`
          : `10th: ${student.tenthPercentage ?? 'N/A'}%, Diploma: ${student.diplomaPercentage ?? 'N/A'}%`;

    return [
      'Student Admission Report',
      `Generated: ${new Date().toLocaleString('en-IN')}`,
      '',
      `Student ID: ${student.studentId}`,
      `Student Name: ${student.studentName}`,
      `Gender: ${student.gender}`,
      `Caste: ${student.caste}`,
      `Freeship Card: ${student.freeshipCard ? 'YES' : 'NO'}`,
      `Program Type: ${student.programType}`,
      `Branch: ${student.branch}`,
      `Marks: ${marks}`,
      `Minimum Criteria: ${student.minimumCriteria}`,
      `Fee: ${this.formatInr(student.fee)}`,
    ];
  }

  private buildAllStudentsPdfLines(): string[] {
    const lines: string[] = [
      'Student Admission Report - All Students',
      `Generated: ${new Date().toLocaleString('en-IN')}`,
      `Total Students: ${this.students.length}`,
      '',
    ];

    if (this.students.length === 0) {
      lines.push('No students available.');
      return lines;
    }

    for (const student of this.students) {
      lines.push(
        `ID: ${student.studentId} | Name: ${student.studentName} | Program: ${student.programType} | Branch: ${student.branch} | Fee: ${this.formatInr(student.fee)}`,
      );
    }

    return lines;
  }

  private downloadPdfFile(filename: string, lines: string[]): void {
    const pdfBytes = this.buildSimplePdf(lines);
    const stableBytes = new Uint8Array(pdfBytes.length);
    stableBytes.set(pdfBytes);
    const blob = new Blob([stableBytes.buffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  private buildSimplePdf(lines: string[]): Uint8Array {
    const maxLinesPerPage = 45;
    const pageChunks: string[][] = [];

    for (let start = 0; start < lines.length; start += maxLinesPerPage) {
      pageChunks.push(lines.slice(start, start + maxLinesPerPage));
    }

    if (pageChunks.length === 0) {
      pageChunks.push(['Student Admission Report']);
    }

    const pageCount = pageChunks.length;
    const firstPageObject = 3;
    const fontObject = firstPageObject + pageCount * 2;
    const totalObjects = fontObject;
    const objectBodies: string[] = new Array(totalObjects + 1).fill('');

    const kids: string[] = [];
    for (let index = 0; index < pageCount; index += 1) {
      const pageObject = firstPageObject + index * 2;
      const contentObject = pageObject + 1;
      const contentStream = this.buildPdfContentStream(pageChunks[index]);

      objectBodies[contentObject] = `<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream`;
      objectBodies[pageObject] =
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ` +
        `/Resources << /Font << /F1 ${fontObject} 0 R >> >> /Contents ${contentObject} 0 R >>`;
      kids.push(`${pageObject} 0 R`);
    }

    objectBodies[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objectBodies[2] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${pageCount} >>`;
    objectBodies[fontObject] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';

    let pdf = '%PDF-1.4\n';
    const offsets: number[] = new Array(totalObjects + 1).fill(0);

    for (let objectNumber = 1; objectNumber <= totalObjects; objectNumber += 1) {
      offsets[objectNumber] = pdf.length;
      pdf += `${objectNumber} 0 obj\n${objectBodies[objectNumber]}\nendobj\n`;
    }

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${totalObjects + 1}\n`;
    pdf += '0000000000 65535 f \n';

    for (let objectNumber = 1; objectNumber <= totalObjects; objectNumber += 1) {
      pdf += `${String(offsets[objectNumber]).padStart(10, '0')} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

    return new TextEncoder().encode(pdf);
  }

  private buildPdfContentStream(lines: string[]): string {
    const streamLines: string[] = ['BT', '/F1 12 Tf', '14 TL', '50 792 Td'];

    lines.forEach((line, index) => {
      if (index > 0) {
        streamLines.push('T*');
      }
      streamLines.push(`(${this.escapePdfText(line)}) Tj`);
    });

    streamLines.push('ET');
    return streamLines.join('\n');
  }

  private escapePdfText(input: string): string {
    return input
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)')
      .replace(/[^\x20-\x7E]/g, '?');
  }

  private sanitizeFileName(value: string): string {
    return value.replace(/[^a-zA-Z0-9-_]/g, '_');
  }

  private validateAndBuildStudent(form: StudentForm, idToIgnore = ''): { student: Student | null; error: string } {
    const studentId = form.studentId.trim();
    const studentName = form.studentName.trim();

    if (!studentId || !studentName || !form.branch) {
      return { student: null, error: 'Student ID, Student Name, and Branch are required.' };
    }

    const duplicateId = this.students.some(
      (student) =>
        student.studentId.toLowerCase() === studentId.toLowerCase() &&
        student.studentId.toLowerCase() !== idToIgnore.toLowerCase(),
    );

    if (duplicateId) {
      return { student: null, error: 'Student ID already exists.' };
    }

    let minimumCriteria = '';
    let baseFee = 0;

    if (form.programType === 'Degree') {
      const rule = DEGREE_RULES.find((item) => item.branch === form.branch);
      if (!rule) {
        return { student: null, error: 'Invalid Degree branch selected.' };
      }
      if (form.twelfthPercentage === null) {
        return { student: null, error: 'Enter 12th percentage for Degree admission.' };
      }
      if (form.twelfthPercentage < rule.min12) {
        return {
          student: null,
          error: `Student cannot add because minimum marks is ${rule.min12}% in 12th for ${rule.branch}.`,
        };
      }
      minimumCriteria = `12th >= ${rule.min12}%`;
      baseFee = rule.fee;
    }

    if (form.programType === 'Diploma') {
      const rule = DIPLOMA_RULES.find((item) => item.branch === form.branch);
      if (!rule) {
        return { student: null, error: 'Invalid Diploma branch selected.' };
      }
      if (form.tenthPercentage === null) {
        return { student: null, error: 'Enter 10th percentage for Diploma admission.' };
      }
      if (form.tenthPercentage < rule.min10) {
        return {
          student: null,
          error: `Student cannot add because minimum marks is ${rule.min10}% in 10th for ${rule.branch}.`,
        };
      }
      minimumCriteria = `10th >= ${rule.min10}%`;
      baseFee = rule.fee;
    }

    if (form.programType === 'D2D') {
      const rule = D2D_RULES.find((item) => item.branch === form.branch);
      if (!rule) {
        return { student: null, error: 'Invalid D2D branch selected.' };
      }
      if (form.tenthPercentage === null || form.diplomaPercentage === null) {
        return { student: null, error: 'Enter both 10th percentage and Diploma percentage for D2D.' };
      }
      if (form.tenthPercentage < rule.min10 || form.diplomaPercentage < rule.minDiploma) {
        return {
          student: null,
          error: `Student cannot add because minimum marks is Diploma ${rule.minDiploma}% and 10th ${rule.min10}% for ${rule.branch}.`,
        };
      }
      minimumCriteria = `Diploma >= ${rule.minDiploma}%, 10th >= ${rule.min10}%`;
      baseFee = rule.fee;
    }

    const finalFee =
      (form.caste === 'SC' || form.caste === 'ST') && form.freeshipCard === 'YES' ? 6000 : baseFee;

    return {
      student: {
        studentId,
        studentName,
        gender: form.gender,
        caste: form.caste,
        freeshipCard: form.freeshipCard === 'YES',
        programType: form.programType,
        twelfthPercentage: form.twelfthPercentage,
        tenthPercentage: form.tenthPercentage,
        diplomaPercentage: form.diplomaPercentage,
        branch: form.branch,
        minimumCriteria,
        fee: finalFee,
      },
      error: '',
    };
  }

  private clearIrrelevantMarks(form: StudentForm): void {
    if (form.programType === 'Degree') {
      form.tenthPercentage = null;
      form.diplomaPercentage = null;
      return;
    }

    if (form.programType === 'Diploma') {
      form.twelfthPercentage = null;
      form.diplomaPercentage = null;
      return;
    }

    form.twelfthPercentage = null;
  }
}
