-- Add 'order' column to artworks, projects, and animations tables

DO $$ 
BEGIN
    -- Check if order column exists in artworks, if not add it
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'artworks' AND column_name = 'order'
    ) THEN
        ALTER TABLE artworks 
        ADD COLUMN "order" INTEGER DEFAULT 0 NOT NULL;
        
        RAISE NOTICE 'Added order column to artworks table';
    ELSE
        RAISE NOTICE 'Order column already exists in artworks table';
    END IF;

    -- Check if order column exists in projects, if not add it
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'projects' AND column_name = 'order'
    ) THEN
        ALTER TABLE projects 
        ADD COLUMN "order" INTEGER DEFAULT 0 NOT NULL;
        
        RAISE NOTICE 'Added order column to projects table';
    ELSE
        RAISE NOTICE 'Order column already exists in projects table';
    END IF;

    -- Check if order column exists in animations, if not add it
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'animations' AND column_name = 'order'
    ) THEN
        ALTER TABLE animations 
        ADD COLUMN "order" INTEGER DEFAULT 0 NOT NULL;
        
        RAISE NOTICE 'Added order column to animations table';
    ELSE
        RAISE NOTICE 'Order column already exists in animations table';
    END IF;
END $$;
