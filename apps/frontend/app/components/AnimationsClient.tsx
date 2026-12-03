'use client';

import { useState, useMemo, useEffect } from 'react';
import AnimationItem from './AnimationItem';
import { getAnimations, type Animation as KakuAnimation } from '../lib/api';
import LoadingAnimation from './LoadingAnimation';
import { devLog } from '../utils/utils';

interface AnimationItemData {
  id: number;
  title: string;
  description?: string | null;
  categories: string[];
  videos: string[];
  slug?: string | null;
  cover_image_path?: string | null;
}

function mapAnimations(animations: KakuAnimation[]): AnimationItemData[] {
  return animations.map((animation) => ({
    id: animation.id,
    title: animation.title,
    description: animation.description,
    categories: animation.animation_categories?.map((cat) => cat.category.name) || ['Uncategorized'],
    videos: animation.batch_video_path || [],
    slug: animation.slug,
    cover_image_path: animation.cover_image_path,
  }));
}

interface AnimationsClientProps {
  initialAnimations?: KakuAnimation[];
}

export default function AnimationsClient({ initialAnimations }: AnimationsClientProps) {
  const hasInitial = Boolean(initialAnimations && initialAnimations.length > 0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [animationsData, setAnimationsData] = useState<AnimationItemData[]>(() =>
    initialAnimations ? mapAnimations(initialAnimations) : []
  );
  const [loading, setLoading] = useState(!hasInitial);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (hasInitial) return;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const animations = await getAnimations(1, 1, 100);
        setAnimationsData(mapAnimations(animations.data));
      } catch (err) {
        setError('Failed to load animations. Please try again later.');
        devLog('Error fetching animations:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [hasInitial]);

  const categories = useMemo(() => {
    const allCategories = animationsData.flatMap((item) => item.categories);
    return ['All', ...Array.from(new Set(allCategories))];
  }, [animationsData]);

  const filteredItems = useMemo(() => {
    return animationsData.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.categories.includes(selectedCategory);
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [animationsData, selectedCategory, searchTerm]);

  if (loading) {
    return <LoadingAnimation size={256} />;
  }

  if (error) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 animate-fade-in">
      <div className="mx-auto max-w-7xl w-full">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Animations</h1>

          <div className="mb-6">
            <input
              type="text"
              placeholder="Search animations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <AnimationItem
              key={item.id}
              id={item.id.toString()}
              title={item.title}
              description={item.description}
              categories={item.categories}
              videos={item.videos}
              slug={item.slug}
              cover_image_path={item.cover_image_path}
            />
          ))}
        </div>

        {filteredItems.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No animations found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
