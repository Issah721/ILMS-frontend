import React from 'react';
import { Book } from 'lucide-react';

const BookCard = ({ book, onClick }) => {
    const {
        title,
        author,
        isbn,
        cover_image,
        status = 'available',
    } = book;

    const statusConfig = {
        available: {
            label: 'Available',
            className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        },
        borrowed: {
            label: 'Borrowed',
            className: 'bg-amber-50 text-amber-700 border-amber-200',
        },
    };

    const currentStatus = statusConfig[status] || statusConfig.available;

    return (
        <div
            onClick={onClick}
            className="group card card-hover cursor-pointer relative flex flex-col h-full overflow-hidden"
        >
            {/* Book Cover */}
            <div className="aspect-[2/3] w-full bg-surface-100 relative overflow-hidden">
                {cover_image ? (
                    <img
                        src={cover_image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center bg-surface-50">
                        <Book className="w-12 h-12 text-surface-300" />
                    </div>
                )}

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Book Info */}
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-heading font-semibold text-surface-900 text-lg leading-tight line-clamp-2 mb-1 group-hover:text-primary-600 transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-surface-500 mb-3 font-medium">{author}</p>

                <div className="mt-auto flex items-center justify-between">
                    {isbn && (
                        <span className="text-xs text-surface-400 font-mono">
                            {isbn}
                        </span>
                    )}

                    {/* Status Badge */}
                    <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${currentStatus.className}`}
                    >
                        {currentStatus.label}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
