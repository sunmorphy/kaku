'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import ContactForm from './ContactForm';
import { getProfile, type Profile } from '../lib/api';
import RichTextContent from './RichTextContent';
import LoadingAnimation from './LoadingAnimation';
import { devLog } from '../utils/utils';

interface ContactItem {
  id: string;
  label: string;
  url: string;
  iconName: string;
}

function buildContactData(profileData: Profile | null): ContactItem[] {
  if (!profileData) return [];
  const items: ContactItem[] = [];

  if (profileData.email) {
    items.push({
      id: 'email',
      label: profileData.email,
      url: `mailto:${profileData.email}`,
      iconName: 'envelope',
    });
  }

  profileData.socials?.forEach((social) => {
    const parts = social.split('|');
    const iconName = parts.length > 1 ? parts[0] : 'link';
    const url = parts.length > 1 ? parts[1] : social;

    try {
      const urlObject = new URL(url.startsWith('http') ? url : `https://${url}`);
      const domain = urlObject.hostname.replace('www.', '');
      const username = urlObject.pathname.split('/').filter((p) => p)[0] || domain;

      items.push({
        id: `${domain}-${username}`,
        label: username,
        url: url.startsWith('http') ? url : `https://${url}`,
        iconName,
      });
    } catch {
      // Ignore malformed social URLs
    }
  });

  return items;
}

interface AboutClientProps {
  initialProfile?: Profile | null;
}

export default function AboutClient({ initialProfile = null }: AboutClientProps) {
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [loading, setLoading] = useState(!initialProfile);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProfile) return;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const profileData = await getProfile();
        if (profileData) {
          setProfile(profileData);
        }
      } catch (err) {
        setError('Failed to load profile data. Using default information.');
        devLog('Error fetching profile data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [initialProfile]);

  const contactData = useMemo(() => buildContactData(profile), [profile]);

  if (loading) {
    return <LoadingAnimation size={256} />;
  }

  return (
    <div className="min-h-screen p-8 animate-fade-in">
      <div className="mx-auto xl:w-3/5 w-full">
        {error && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">{error}</p>
          </div>
        )}

        <div className="flex flex-col xl:flex-row gap-12 xl:gap-16">
          <div className="xl:w-1/3 flex justify-center xl:justify-end">
            <div className="relative w-64 h-64 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
              {profile?.profile_image_path && (
                <Image
                  src={profile.profile_image_path}
                  alt={profile.name || 'Rahma Dwin'}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </div>

          <div className="xl:w-2/3 space-y-8">
            <div>
              <h1 className="text-2xl font-semibold mb-4">Hi, I&apos;m {profile?.name}</h1>
              <RichTextContent
                content={profile?.summary ? profile.summary : ''}
                className="space-y-4 text-gray-700 leading-relaxed"
              />
            </div>

            <div className="pt-4">
              <p className="text-gray-600 italic">
                I&apos;m always open to new opportunities and collaborations. Feel free to reach out!
              </p>
            </div>

            <div className="flex flex-col xl:grid xl:grid-cols-2 gap-8">
              <div className="order-2 xl:order-1">
                <ContactForm />
              </div>

              <div className="order-1 xl:order-2">
                <h2 className="text-xl font-semibold mb-4">Let&apos;s Connect</h2>
                <div className="space-y-3">
                  {contactData.map((contact) => (
                    <div key={contact.id} className="flex items-center gap-3">
                      <div className="w-5 h-5 text-primary">
                        <i className={`ph ph-${contact.iconName} text-xl`}></i>
                      </div>
                      <a
                        href={contact.url}
                        target={contact.id === 'email' ? '_self' : '_blank'}
                        rel={contact.id === 'email' ? undefined : 'noopener noreferrer nofollow'}
                        className="text-primary hover:underline"
                        onClick={(e) => {
                          if (contact.id !== 'email') {
                            e.preventDefault();
                            window.open(contact.url, '_blank', 'noopener,noreferrer');
                          }
                        }}
                      >
                        {contact.label}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
