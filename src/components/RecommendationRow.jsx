import React, { useEffect, useState } from 'react';
import BookCard from './BookCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';
import recommendationService from '@/services/recommendationService';
import { Sparkles } from 'lucide-react';

const RecommendationRow = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchRecommendations = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await recommendationService.getAIRecommendations();
            const recs = Array.isArray(data) ? data : (data?.recommendations || []);
            setRecommendations(recs);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load recommendations');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecommendations();
    }, []);

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <LoadingSpinner message="Curating your personal recommendations..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-6">
                <ErrorAlert
                    message={error}
                    onRetry={fetchRecommendations}
                />
            </div>
        );
    }

    if (!recommendations || recommendations.length === 0) {
        return (
            <div className="bg-surface-50 rounded-xl border border-surface-200 p-8 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-100 mb-4">
                    <Sparkles className="w-6 h-6 text-surface-400" />
                </div>
                <h3 className="text-lg font-medium text-surface-900 mb-1">No recommendations yet</h3>
                <p className="text-surface-500">Start borrowing books to get personalized suggestions powered by AI.</p>
            </div>
        );
    }

    return (
        <section className="space-y-6">
            <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-primary-100 rounded-lg">
                    <Sparkles className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                    <h2 className="text-xl font-heading font-semibold text-surface-900">
                        Recommended for You
                    </h2>
                    <p className="text-sm text-surface-500">Curated based on your reading history</p>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {recommendations.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
        </section>
    );
};

export default RecommendationRow;
