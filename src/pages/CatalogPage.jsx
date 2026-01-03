import React, { useEffect, useState } from 'react';
import BookCard from '@/components/BookCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorAlert from '@/components/ErrorAlert';
import bookService from '@/services/bookService';
import { Search, BookOpen, Filter } from 'lucide-react';
import Input from '@/components/ui/Input';

const CatalogPage = () => {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchBooks = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await bookService.getBooks();
            setBooks(data);
            setFilteredBooks(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load books');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredBooks(books);
        } else {
            const filtered = books.filter((book) =>
                book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.author.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredBooks(filtered);
        }
    }, [searchQuery, books]);

    return (
        <div className="space-y-8">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-surface-900">Library Catalog</h1>
                    <p className="text-surface-500 mt-1">Explore our collection of books</p>
                </div>

                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-surface-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full pl-10 pr-4 py-2.5 bg-white border border-surface-200 rounded-xl text-surface-900 placeholder-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm transition-all"
                    />
                </div>
            </div>

            {/* Content */}
            {loading && (
                <div className="py-20 flex justify-center">
                    <LoadingSpinner message="Loading catalog..." />
                </div>
            )}

            {error && (
                <ErrorAlert
                    message={error}
                    onRetry={fetchBooks}
                />
            )}

            {!loading && !error && filteredBooks.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-surface-300">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-100 mb-4">
                        <BookOpen className="w-8 h-8 text-surface-400" />
                    </div>
                    <h3 className="text-lg font-medium text-surface-900 mb-1">No books found</h3>
                    <p className="text-surface-500 max-w-sm mx-auto">
                        {searchQuery ? `We couldn't find any books matching "${searchQuery}"` : 'The library catalog is currently empty.'}
                    </p>
                </div>
            )}

            {!loading && !error && filteredBooks.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredBooks.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CatalogPage;
