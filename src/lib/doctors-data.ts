
export const hospitalsData: Record<string, { location: string; address: string; phone: string; website: string; hours?: string; rating?: string; reviews?: string }> = {
    "Guntur Kidney & Multispeciality Hospital": {
        location: "Guntur",
        address: "Kothapet, Guntur, Andhra Pradesh 522001",
        phone: "8008334948",
        website: "https://gunturkidneyhospital.com",
        hours: "Open 24 hours"
    },
    "AIIMS, Mangalagiri": {
        location: "Mangalagiri",
        address: "Mangalagiri, Andhra Pradesh 522503",
        phone: "08645 295 000",
        website: "https://www.aiimsmangalagiri.edu.in/",
        hours: "Open ⋅ Closes 5pm"
    },
    "Guntur Government Hospital": {
        location: "Guntur",
        address: "7CXV+Q6M, Sambasiva Pet, Guntur, Andhra Pradesh 522001",
        phone: "0863 223 4594",
        website: "https://gmc.ap.gov.in/ggh-guntur.html",
        hours: "Open 24 hours"
    },
    "Aster Ramesh Hospitals": {
        location: "Guntur",
        address: "Collector Office Rd, Beside Hindu College Grounds, Nagarampalem, Guntur, Andhra Pradesh 522004",
        phone: "0863 237 7777",
        website: "https://www.asterramesh.com/",
        hours: "Open 24 hours",
        rating: "4.8",
        reviews: "23,960 Google reviews"
    },
    "Lalitha Super Speciality Hospitals": {
        location: "Guntur",
        address: "12-21-13, Kothapet Main Rd, Kothapeta, Guntur, Andhra Pradesh 522001",
        phone: "094907 59378",
        website: "https://lalithahospitals.com/",
        hours: "Open 24 hours",
        rating: "4.5",
        reviews: "2,629 Google reviews"
    },
};

export const allDoctors = [
    { name: "Dr. V. Venkata Naidu, MS, MCh", specialty: "Urologist", experience: 25, hospital: "Guntur Kidney & Multispeciality Hospital", surgeries: "20,000+ Successful Surgeries", mainDealing: "Urology, advanced surgical procedures, and successful kidney transplants.", avatar: "https://picsum.photos/seed/doc11/100/100", dataAiHint: "male doctor experienced", opFee: 1100, availability: "Mon - Fri, 10 AM - 4 PM", consultationType: "Offline", gender: "Male", rating: 4.8 },
    { name: "General Medicine OP", specialty: "General Physician", experience: 15, hospital: "AIIMS, Mangalagiri", surgeries: "N/A", mainDealing: "General health consultations and treatment.", avatar: "https://picsum.photos/seed/govdoc1/100/100", dataAiHint: "doctor symbol", opFee: 10, availability: "Mon - Sat, 9 AM - 1 PM", consultationType: "Offline", gender: "Both", rating: 4.2 },
    { name: "Orthopedics OP", specialty: "Orthopedic Surgeon", experience: 20, hospital: "AIIMS, Mangalagiri", surgeries: "N/A", mainDealing: "Bone, joint, and muscle related issues.", avatar: "https://picsum.photos/seed/govdoc2/100/100", dataAiHint: "hospital icon", opFee: 10, availability: "Mon - Fri, 9 AM - 1 PM", consultationType: "Offline", gender: "Both", rating: 4.4 },
    { name: "Cardiology OP", specialty: "Cardiologist", experience: 18, hospital: "Guntur Government Hospital", surgeries: "N/A", mainDealing: "Heart-related diseases and check-ups.", avatar: "https://picsum.photos/seed/govdoc3/100/100", dataAiHint: "heart icon", opFee: 10, availability: "Mon - Sat, 10 AM - 2 PM", consultationType: "Offline", gender: "Both", rating: 4.3 },
    { name: "Dermatology OP", specialty: "Dermatologist", experience: 12, hospital: "Guntur Government Hospital", surgeries: "N/A", mainDealing: "Skin, hair, and nail problems.", avatar: "https://picsum.photos/seed/govdoc4/100/100", dataAiHint: "medical cross", opFee: 10, availability: "Mon, Wed, Fri, 2 PM - 5 PM", consultationType: "Offline", gender: "Both", rating: 4.1 },
    { name: "Dr. Ramana", specialty: "Cardiologist", experience: 15, hospital: "Aster Ramesh Hospitals", surgeries: "500+ Angioplasties", mainDealing: "Interventional Cardiology, Heart Failure Management.", avatar: "https://picsum.photos/seed/doc_ramana/100/100", dataAiHint: "male doctor serious", opFee: 800, availability: "Mon - Sat, 9 AM - 5 PM", consultationType: "Both", gender: "Male", rating: 4.9 },
    { name: "Dr. Lakshminarayana", specialty: "Orthopedic Surgeon", experience: 22, hospital: "Aster Ramesh Hospitals", surgeries: "1000+ Joint Replacements", mainDealing: "Knee and Hip Replacement, Trauma Surgery.", avatar: "https://picsum.photos/seed/doc_lakshmi/100/100", dataAiHint: "male doctor experienced", opFee: 750, availability: "Mon - Fri, 10 AM - 4 PM", consultationType: "Offline", gender: "Male", rating: 4.8 },
    { name: "Dr. Ashok", specialty: "Neurologist", experience: 18, hospital: "Aster Ramesh Hospitals", surgeries: "N/A", mainDealing: "Stroke, Epilepsy, Headache Management.", avatar: "https://picsum.photos/seed/doc_ashok/100/100", dataAiHint: "male doctor thinking", opFee: 900, availability: "Tue, Thu, Sat, 11 AM - 3 PM", consultationType: "Offline", gender: "Male", rating: 4.7 },
    { name: "Dr. Siva Parvathi", specialty: "Gynaecologist", experience: 20, hospital: "Aster Ramesh Hospitals", surgeries: "2000+ Deliveries", mainDealing: "High-risk Pregnancy, Infertility.", avatar: "https://picsum.photos/seed/doc_siva/100/100", dataAiHint: "female doctor smiling", opFee: 700, availability: "Mon - Sat, 10 AM - 5 PM", consultationType: "Both", gender: "Female", rating: 4.9 },
    { name: "Dr. Sathyam", specialty: "General Physician", experience: 12, hospital: "Aster Ramesh Hospitals", surgeries: "N/A", mainDealing: "Diabetes, Hypertension, Infectious Diseases.", avatar: "https://picsum.photos/seed/doc_sathyam/100/100", dataAiHint: "male doctor friendly", opFee: 600, availability: "Mon - Sat, 9 AM - 6 PM", consultationType: "Online", gender: "Male", rating: 4.6 },
    { name: "Dr. Ramana", specialty: "Pediatrician", experience: 10, hospital: "Aster Ramesh Hospitals", surgeries: "N/A", mainDealing: "General Pediatrics, Vaccinations.", avatar: "https://picsum.photos/seed/doc_ramana_ped/100/100", dataAiHint: "male doctor with child", opFee: 650, availability: "Mon - Fri, 9 AM - 1 PM", consultationType: "Offline", gender: "Male", rating: 4.5 },
    { name: "Dr. Lakshminarayana", specialty: "Dermatologist", experience: 8, hospital: "Aster Ramesh Hospitals", surgeries: "N/A", mainDealing: "Acne, Psoriasis, Skin Allergies.", avatar: "https://picsum.photos/seed/doc_lakshmi_derm/100/100", dataAiHint: "doctor examining skin", opFee: 700, availability: "Mon, Wed, Fri, 3 PM - 6 PM", consultationType: "Online", gender: "Male", rating: 4.4 },
    { name: "Dr. P.V. Raghava Sarma", specialty: "Cardiologist", experience: 30, hospital: "Lalitha Super Speciality Hospitals", surgeries: "Founder, HOD & Senior Consultant", mainDealing: "Interventional Cardiology, Structural Heart Disease.", avatar: "https://picsum.photos/seed/lalitha1/100/100", dataAiHint: "senior male doctor", opFee: 1200, availability: "Mon - Sat, 10 AM - 5 PM", consultationType: "Offline", gender: "Male", rating: 4.9 },
    { name: "Dr. G. Deepthi", specialty: "Cardiologist", experience: 10, hospital: "Lalitha Super Speciality Hospitals", surgeries: "Senior Resident/Consultant", mainDealing: "Echocardiography, Heart Failure.", avatar: "https://picsum.photos/seed/lalitha2/100/100", dataAiHint: "female doctor professional", opFee: 900, availability: "Mon - Sat, 9 AM - 4 PM", consultationType: "Offline", gender: "Female", rating: 4.8 },
    { name: "Dr. K. Phani", specialty: "Cardiologist", experience: 8, hospital: "Lalitha Super Speciality Hospitals", surgeries: "MD, DM Cardiology", mainDealing: "General Cardiology", avatar: "https://picsum.photos/seed/lalitha3/100/100", dataAiHint: "male doctor friendly", opFee: 800, availability: "By Appointment", consultationType: "Offline", gender: "Male", rating: 4.7 },
    { name: "Dr. P. Vijaya", specialty: "Neurologist", experience: 28, hospital: "Lalitha Super Speciality Hospitals", surgeries: "Founder, HOD & Chief Neurologist/Stroke Specialist", mainDealing: "Stroke Management, Epilepsy, Movement Disorders.", avatar: "https://picsum.photos/seed/lalitha4/100/100", dataAiHint: "senior female doctor", opFee: 1100, availability: "Mon - Fri, 10 AM - 4 PM", consultationType: "Offline", gender: "Female", rating: 4.9 },
    { name: "Dr. I. Maruthi Prasad", specialty: "Cardiothoracic & Vascular Surgeon", experience: 20, hospital: "Lalitha Super Speciality Hospitals", surgeries: "M.S., M.Ch (CTVS), Bypass, Thoracic and Vascular Surgeon", mainDealing: "Bypass Surgery, Valve Repair, Vascular Surgery.", avatar: "https://picsum.photos/seed/lalitha5/100/100", dataAiHint: "male surgeon", opFee: 1500, availability: "By Appointment", consultationType: "Offline", gender: "Male", rating: 4.8 },
    { name: "Dr. N. Srinivasa Rao", specialty: "Neurosurgeon", experience: 22, hospital: "Lalitha Super Speciality Hospitals", surgeries: "M.S., M.Ch (Neurosurgeon)", mainDealing: "Brain Tumors, Spine Surgery, Trauma.", avatar: "https://picsum.photos/seed/lalitha6/100/100", dataAiHint: "experienced male surgeon", opFee: 1400, availability: "Mon, Wed, Fri, 11 AM - 3 PM", consultationType: "Offline", gender: "Male", rating: 4.8 },
    { name: "Dr. S. Uma Shanker", specialty: "General & Laparoscopic Surgeon", experience: 18, hospital: "Lalitha Super Speciality Hospitals", surgeries: "DNB., MRCS., FAIS., FHPB. (HOD)", mainDealing: "Laparoscopic Procedures, Hernia, Gallbladder.", avatar: "https://picsum.photos/seed/lalitha7/100/100", dataAiHint: "male surgeon smiling", opFee: 950, availability: "Mon - Sat, 10 AM - 5 PM", consultationType: "Offline", gender: "Male", rating: 4.7 },
    { name: "Dr. N.V. Siva Rama Krishna", specialty: "Orthopedic Surgeon", experience: 25, hospital: "Lalitha Super Speciality Hospitals", surgeries: "M.S Ortho., Mch Ortho., FRNA (Joint replacement, Spine & Trauma Surgeon)", mainDealing: "Joint Replacement, Spine Surgery, Trauma.", avatar: "https://picsum.photos/seed/lalitha8/100/100", dataAiHint: "orthopedic surgeon", opFee: 1000, availability: "Tue, Thu, Sat, 9 AM - 2 PM", consultationType: "Offline", gender: "Male", rating: 4.9 },
    { name: "Dr. N. Praveen", specialty: "Nephrologist", experience: 15, hospital: "Lalitha Super Speciality Hospitals", surgeries: "MD., DM (Nephrologist)", mainDealing: "Kidney Disease, Dialysis, Transplant Nephrology.", avatar: "https://picsum.photos/seed/lalitha9/100/100", dataAiHint: "male doctor portrait", opFee: 900, availability: "Mon - Fri, 2 PM - 6 PM", consultationType: "Offline", gender: "Male", rating: 4.6 },
    { name: "Dr. S. Lakshmi Kumari", specialty: "Pulmonologist", experience: 12, hospital: "Lalitha Super Speciality Hospitals", surgeries: "MD (Pulmonologist)", mainDealing: "Asthma, COPD, Sleep Apnea.", avatar: "https://picsum.photos/seed/lalitha10/100/100", dataAiHint: "female doctor thoughtful", opFee: 850, availability: "Mon - Sat, 10 AM - 1 PM", consultationType: "Offline", gender: "Female", rating: 4.7 },
    { name: "Dr. P. Saravana Kumar", specialty: "Urologist", experience: 14, hospital: "Lalitha Super Speciality Hospitals", surgeries: "MBBS, MS, M Ch (Urology)", mainDealing: "Kidney Stones, Prostate Issues, Uro-oncology.", avatar: "https://picsum.photos/seed/lalitha11/100/100", dataAiHint: "male urologist", opFee: 950, availability: "Tue, Thu, 10 AM - 3 PM", consultationType: "Offline", gender: "Male", rating: 4.6 },
    { name: "Dr. P. Sirisha", specialty: "Gynaecologist", experience: 16, hospital: "Lalitha Super Speciality Hospitals", surgeries: "MS., OBG., MRCP (Gynaecologist)", mainDealing: "Obstetrics, Gynaecology, Laparoscopic Surgery.", avatar: "https://picsum.photos/seed/lalitha12/100/100", dataAiHint: "female gynaecologist", opFee: 800, availability: "Mon - Sat, 9 AM - 5 PM", consultationType: "Both", gender: "Female", rating: 4.8 },
    { name: "Dr. Sravani", specialty: "Ophthalmologist", experience: 7, hospital: "Lalitha Super Speciality Hospitals", surgeries: "DNB (Ophthalmologist)", mainDealing: "Cataract, Refractive Surgery.", avatar: "https://picsum.photos/seed/lalitha13/100/100", dataAiHint: "female ophthalmologist", opFee: 700, availability: "Mon, Wed, Fri, 10 AM - 2 PM", consultationType: "Offline", gender: "Female", rating: 4.5 },
];
