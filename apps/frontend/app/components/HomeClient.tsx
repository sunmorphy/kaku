'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProfile, type Profile } from '../lib/api';
import LoadingAnimation from './LoadingAnimation';
import { devLog } from '../utils/utils';

interface HomeClientProps {
  initialProfile?: Profile | null;
}

export default function HomeClient({ initialProfile = null }: HomeClientProps) {
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [loading, setLoading] = useState(!initialProfile);

  useEffect(() => {
    if (initialProfile) return;

    async function fetchProfile() {
      try {
        const profileData = await getProfile();
        setProfile(profileData);
      } catch (error) {
        devLog('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [initialProfile]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white backdrop-blur-sm z-50 flex items-center justify-center">
        <LoadingAnimation size={256} />
      </div>
    );
  }

  return (
    <div className='min-h-screen relative animate-fade-in'>
      <div className='h-screen w-full relative overflow-hidden'>
        <div className="absolute inset-0">
          {profile?.banner_image_path && (
            <Image
              src={profile.banner_image_path}
              alt={`${profile.pseudonym} - ${profile.role}`}
              fill
              className='object-cover'
              priority
              fetchPriority='high'
            />
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-8">
            <div className="max-w-2xl">
              <div className="mb-6">
                <h1 className='text-5xl md:text-7xl font-bold text-white mb-4 leading-tight'>{profile?.pseudonym}</h1>
                <p className='text-xl md:text-2xl text-gray-200 mb-2 tracking-wide'>{profile?.role}</p>
                <p className='text-base md:text-lg text-gray-300 max-w-lg leading-relaxed'>{profile?.short_summary}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link
                  href="/portfolio"
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-center hover:scale-105"
                >
                  View Portfolio
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-center hover:scale-105"
                >
                  About Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
