import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit3, Trash2, GripVertical } from 'lucide-react'
import { Animation } from '@/types'

interface AnimationCardProps {
    animation: Animation
    onEdit: (animation: Animation) => void
    onDelete: (id: number) => void
    draggable?: boolean
    onDragStart?: (e: React.DragEvent) => void
    onDragOver?: (e: React.DragEvent) => void
    onDragLeave?: (e: React.DragEvent) => void
    onDrop?: (e: React.DragEvent) => void
    onDragEnd?: (e: React.DragEvent) => void
    isDragging?: boolean
}

export function AnimationCard({
    animation,
    onEdit,
    onDelete,
    draggable = false,
    onDragStart,
    onDragOver,
    onDragLeave,
    onDrop,
    onDragEnd,
    isDragging = false,
}: AnimationCardProps) {
    return (
        <Card
            draggable={draggable}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onDragEnd={onDragEnd}
            className={`overflow-hidden transition-all duration-150 ${
                draggable ? 'cursor-grab active:cursor-grabbing hover:shadow-md' : ''
            } ${isDragging ? 'opacity-40 border-dashed border-primary ring-2 ring-primary/50' : ''}`}
        >
            <div className="aspect-video bg-gray-100 relative group">
                {draggable && (
                    <div className="absolute top-2 left-2 bg-black/60 hover:bg-black/80 text-white p-1 rounded-md backdrop-blur-sm z-10 cursor-grab active:cursor-grabbing transition-colors">
                        <GripVertical className="w-4 h-4" />
                    </div>
                )}
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm z-10">
                    {animation.batch_video_path.length} video{animation.batch_video_path.length > 1 ? 's' : ''}
                </div>
                <img
                    src={animation.cover_image_path ? animation.cover_image_path : '/no-cover.svg'}
                    alt={animation.title}
                    className="w-full h-full object-cover pointer-events-none"
                    onError={(e) => {
                        e.currentTarget.src = '/no-cover.svg'
                    }}
                />
            </div>
            <CardContent className="p-4">
                <div className="flex justify-between mb-2">
                    <div className="flex flex-col">
                        <h3 className="font-medium text-md line-clamp-1 mb-1">
                            {animation.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                            {animation.description || ''}
                        </p>
                    </div>
                </div>
                {animation.animation_categories && animation.animation_categories.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                        {animation.animation_categories.map((ac) => (
                            <span
                                key={ac.category.id}
                                className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs"
                            >
                                {ac.category.name}
                            </span>
                        ))}
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                        {new Date(animation.updated_at || animation.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => onEdit(animation)} className="flex-1 sm:flex-none">
                            <Edit3 className="w-4 h-4 sm:mr-0 mr-2" />
                            <span className="sm:hidden">Edit</span>
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => onDelete(animation.id)} className="flex-1 sm:flex-none">
                            <Trash2 className="w-4 h-4 sm:mr-0 mr-2" />
                            <span className="sm:hidden">Delete</span>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
