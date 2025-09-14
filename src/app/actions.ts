"use server";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { getFirestore, doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";
import { app } from "@/lib/firebase";
import type { WorkerProfile, ProviderProfile, User } from "@/lib/types";

import { suggestJobSkills } from "@/ai/flows/suggest-job-skills";
import { summarizeWorkerReviews } from "@/ai/flows/summarize-worker-reviews";
import { matchWorkersToJobs } from "@/ai/flows/match-workers-to-jobs";

const auth = getAuth(app);
const db = getFirestore(app);

type UserData = Omit<WorkerProfile, 'id' | 'createdAt' | 'email'| 'password'> | Omit<ProviderProfile, 'id' | 'createdAt' | 'email' | 'password'> & {email: string, password?: string};

export async function createUser(userData: UserData) {
  const { email, password, ...profileData } = userData;

  if (!password) {
    return { error: "Password is required." };
  }
  
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userDocRef = doc(db, "users", user.uid);
    await setDoc(userDocRef, {
      ...profileData,
      email,
      createdAt: serverTimestamp(),
    });
    
    // Sign in the user after creating the account and profile
    await signInWithEmailAndPassword(auth, email, password);
    
    const newUserDoc = await getDoc(userDocRef);
    const newUser = { id: newUserDoc.id, ...newUserDoc.data() } as User;

    return { user: newUser };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function createJob(jobData: any, providerId: string) {
    try {
        const newJobRef = doc(db, 'jobs', new Date().getTime().toString()); // Simple unique ID
        await setDoc(newJobRef, {
            ...jobData,
            providerId,
            status: 'open',
            postedAt: serverTimestamp(),
        });
        return { jobId: newJobRef.id };
    } catch (error: any) {
        return { error: error.message };
    }
}


export async function getSkillSuggestions(jobDescription: string) {
    if (!jobDescription) return { suggestions: [] };
    try {
        const result = await suggestJobSkills({ jobDescription });
        return { suggestions: result.suggestedSkills };
    } catch (error) {
        console.error("AI skill suggestion failed:", error);
        return { suggestions: [] };
    }
}

export async function getReviewSummary(reviews: string[]) {
    if (reviews.length === 0) return { summary: "No reviews available to summarize."};
    try {
        const result = await summarizeWorkerReviews({ reviews });
        return { summary: result.summary };
    } catch (error) {
        console.error("AI review summary failed:", error);
        return { summary: "Could not generate summary." };
    }
}

export async function getMatchedWorkers(jobDescription: string, workerProfiles: string[]) {
    if (!jobDescription || workerProfiles.length === 0) return { matches: [] };
    try {
        const result = await matchWorkersToJobs({ jobDescription, workerProfiles });
        return { matches: result };
    } catch (error) {
        console.error("AI worker matching failed:", error);
        return { matches: [] };
    }
}
