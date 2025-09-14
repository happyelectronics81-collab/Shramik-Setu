import type { WorkerProfile, ProviderProfile, Job, Review } from './types';
import { Timestamp } from 'firebase/firestore';

// Note: `createdAt` is omitted here because we'll often be creating new Timestamps.
// The type has been adjusted to make it optional.

export const mockProviders: ProviderProfile[] = [
    {
        id: 'provider-1',
        name: 'Suresh Gupta',
        email: 'suresh@guptaconstruction.com',
        phone: '9876543210',
        location: 'Mumbai, India',
        role: 'provider',
        companyName: 'Gupta Construction',
        avatarUrl: 'https://picsum.photos/seed/provider1/200'
    },
    {
        id: 'provider-2',
        name: 'Anjali Verma',
        email: 'anjali@vermaelectrics.com',
        phone: '9876543211',
        location: 'Delhi, India',
        role: 'provider',
        companyName: 'Verma Electrics',
        avatarUrl: 'https://picsum.photos/seed/provider2/200'
    }
];

export const mockReviews: Review[] = [
    {
        id: 'review-1',
        workerId: 'worker-1',
        providerId: 'provider-1',
        jobId: 'job-1',
        rating: 5,
        comment: 'Rajesh was excellent. Very professional and finished the job on time.',
        createdAt: Timestamp.fromDate(new Date('2023-10-15')),
        providerName: 'Gupta Construction'
    },
    {
        id: 'review-2',
        workerId: 'worker-1',
        providerId: 'provider-2',
        jobId: 'job-2',
        rating: 4,
        comment: 'Good work, but was a little late on the first day.',
        createdAt: Timestamp.fromDate(new Date('2023-11-01')),
        providerName: 'Verma Electrics'
    },
     {
        id: 'review-3',
        workerId: 'worker-2',
        providerId: 'provider-1',
        jobId: 'job-3',
        rating: 5,
        comment: 'Sita is a fantastic electrician. Highly recommended!',
        createdAt: Timestamp.fromDate(new Date('2023-11-05')),
        providerName: 'Gupta Construction'
    },
];

export const mockWorkers: WorkerProfile[] = [
    {
        id: 'worker-1',
        name: 'Rajesh Kumar',
        email: 'rajesh.k@example.com',
        phone: '9123456780',
        location: 'Mumbai, India',
        role: 'worker',
        skills: ['Plumbing', 'Pipe Fitting', 'Drain Cleaning'],
        bio: '10+ years of experience in residential and commercial plumbing. I take pride in my work and ensure a clean and efficient job every time.',
        avatarUrl: 'https://picsum.photos/seed/worker1/200',
        reviews: mockReviews.filter(r => r.workerId === 'worker-1'),
        workHistory: [
            { jobTitle: 'Senior Plumber', company: 'Mumbai Plumbing Services', duration: '2018 - Present' },
            { jobTitle: 'Plumbing Apprentice', company: 'Reliable Plumbers', duration: '2015 - 2018' },
        ],
        workImages: [
            { imageUrl: 'https://picsum.photos/seed/work1a/600/400', description: 'Modern bathroom fixture installation.' },
            { imageUrl: 'https://picsum.photos/seed/work1b/600/400', description: 'Complex pipe fitting for a new construction.' },
            { imageUrl: 'https://picsum.photos/seed/work1c/600/400', description: 'Emergency drain cleaning service.' },
        ]
    },
    {
        id: 'worker-2',
        name: 'Sita Devi',
        email: 'sita.d@example.com',
        phone: '9123456781',
        location: 'Delhi, India',
        role: 'worker',
        skills: ['Electrical Wiring', 'Appliance Repair', 'Lighting Installation'],
        bio: 'Licensed electrician with expertise in modern smart home systems and traditional wiring. Safety and quality are my top priorities.',
        avatarUrl: 'https://picsum.photos/seed/worker2/200',
        reviews: mockReviews.filter(r => r.workerId === 'worker-2'),
        workHistory: [
            { jobTitle: 'Master Electrician', company: 'Delhi Electricians Guild', duration: '2020 - Present' },
            { jobTitle: 'Electrician', company: 'City Electricals', duration: '2017 - 2020' },
        ],
        workImages: [
            { imageUrl: 'https://picsum.photos/seed/work2a/600/400', description: 'Smart home lighting control panel.' },
            { imageUrl: 'https://picsum.photos/seed/work2b/600/400', description: 'Complete rewiring of a vintage home.' },
            { imageUrl: 'https://picsum.photos/seed/work2c/600/400', description: 'Outdoor security camera installation.' },
        ]
    },
    {
        id: 'worker-3',
        name: 'Amit Singh',
        email: 'amit.s@example.com',
        phone: '9123456782',
        location: 'Bangalore, India',
        role: 'worker',
        skills: ['Carpentry', 'Furniture Assembly', 'Wood Finishing'],
        bio: 'Skilled carpenter with an eye for detail. I build and repair everything from custom cabinets to furniture.',
        avatarUrl: 'https://picsum.photos/seed/worker3/200',
        reviews: [],
         workHistory: [
            { jobTitle: 'Lead Carpenter', company: 'Bangalore Fine Woodworks', duration: '2019 - Present' },
        ],
        workImages: [
            { imageUrl: 'https://picsum.photos/seed/work3a/600/400', description: 'Custom-built hardwood bookshelf.' },
            { imageUrl: 'https://picsum.photos/seed/work3b/600/400', description: 'Restoration of an antique chair.' },
        ]
    },
    {
        id: 'worker-4',
        name: 'Priya Sharma',
        email: 'priya.s@example.com',
        phone: '9123456783',
        location: 'Kolkata, India',
        role: 'worker',
        skills: ['Painting', 'Wall Texturing', 'Drywall Repair'],
        bio: 'Professional painter available for interior and exterior projects. I deliver a perfect finish.',
        avatarUrl: 'https://picsum.photos/seed/worker4/200',
        reviews: [],
        workImages: [
             { imageUrl: 'https://picsum.photos/seed/work4a/600/400', description: 'Accent wall with textured paint.' },
        ]
    }
];

export const mockJobs: Job[] = [
    {
        id: 'job-1',
        providerId: 'provider-1',
        provider: mockProviders[0],
        title: 'Urgent: Fix Leaky Kitchen Sink',
        description: 'We have a persistent leak under our kitchen sink that needs to be fixed urgently. The cabinet floor is starting to get damaged. Need an experienced plumber to diagnose and repair the issue. All parts and tools must be supplied by the worker.',
        location: 'Mumbai, India',
        requiredSkills: ['Plumbing', 'Pipe Fitting'],
        status: 'open',
        postedAt: Timestamp.fromDate(new Date('2023-11-10T10:00:00Z')),
    },
    {
        id: 'job-2',
        providerId: 'provider-2',
        provider: mockProviders[1],
        title: 'Install New Ceiling Fans in 3 Rooms',
        description: 'Looking for a qualified electrician to install three new ceiling fans in our bedrooms. We have the fans, but the wiring needs to be done. The ceilings are standard height. Job needs to be completed by next week.',
        location: 'Delhi, India',
        requiredSkills: ['Electrical Wiring', 'Lighting Installation'],
        status: 'open',
        postedAt: Timestamp.fromDate(new Date('2023-11-09T14:30:00Z')),
    },
    {
        id: 'job-3',
        providerId: 'provider-1',
        provider: mockProviders[0],
        title: 'Assemble Flat-Pack Wardrobe and Bookshelf',
        description: 'We need help assembling a large wardrobe and a bookshelf from IKEA. Instructions and all parts are available. Need someone with their own tools and experience in furniture assembly to ensure it is done correctly and securely.',
        location: 'Mumbai, India',
        requiredSkills: ['Carpentry', 'Furniture Assembly'],
        status: 'open',
        postedAt: Timestamp.fromDate(new Date('2023-11-08T09:00:00Z')),
    },
    {
        id: 'job-4',
        providerId: 'provider-2',
        provider: mockProviders[1],
        title: 'Interior Painting for 2BHK Apartment',
        description: 'We require a painter to paint the interior of a 2-bedroom apartment. Total area is approx 900 sq ft. We will provide the paint, but all other equipment (brushes, rollers, drop cloths) must be brought by the worker. High-quality finish is a must.',
        location: 'Delhi, India',
        requiredSkills: ['Painting'],
        status: 'open',
        postedAt: Timestamp.fromDate(new Date('2023-11-07T18:00:00Z')),
    }
];

export function getMockWorker(id: string) {
    return mockWorkers.find(w => w.id === id) || null;
}

export function getMockJob(id: string) {
    return mockJobs.find(j => j.id === id) || null;
}
