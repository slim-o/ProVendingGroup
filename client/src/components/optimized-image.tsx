import { useState, useRef, useEffect } from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  quality?: number;
  placeholder?: string;
  'data-testid'?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  width,
  height,
  style,
  quality = 80,
  placeholder = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNGM0Y0RjYiLz4KPC9zdmc+Cg==",
  'data-testid': testId,
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(loading === "eager");
  const [imageSrc, setImageSrc] = useState(loading === "eager" ? src : placeholder);
  const imgRef = useRef<HTMLImageElement>(null);

  // Create optimized URL for better performance
  const getOptimizedUrl = (originalSrc: string) => {
    // If it's an Unsplash URL, add optimization parameters
    if (originalSrc.includes('unsplash.com')) {
      const url = new URL(originalSrc);
      if (width) url.searchParams.set('w', width.toString());
      if (height) url.searchParams.set('h', height.toString());
      url.searchParams.set('q', quality.toString());
      url.searchParams.set('fit', 'crop');
      return url.toString();
    }
    return originalSrc;
  };

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (loading === "eager" || !imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    );

    observer.observe(imgRef.current);

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [loading]);

  // Load the actual image when in view
  useEffect(() => {
    if (isInView && imageSrc !== src) {
      const optimizedSrc = getOptimizedUrl(src);
      
      // Preload the image
      const img = new Image();
      img.onload = () => {
        setImageSrc(optimizedSrc);
        setIsLoaded(true);
      };
      img.src = optimizedSrc;
    } else if (loading === "eager" && imageSrc === src) {
      // For eager images, mark as loaded immediately
      setIsLoaded(true);
    }
  }, [isInView, src, imageSrc, loading]);

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      className={`transition-opacity duration-300 ${
        isLoaded ? "opacity-100" : "opacity-75"
      } ${className}`}
      width={width}
      height={height}
      style={style}
      loading={loading}
      decoding={loading === "eager" ? "sync" : "async"}
      onLoad={() => setIsLoaded(true)}
      data-testid={testId}
      {...props}
    />
  );
}

// Higher-order component for background images with lazy loading
interface LazyBackgroundProps {
  backgroundImage: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  quality?: number;
}

export function LazyBackground({
  backgroundImage,
  children,
  className = "",
  style,
  quality = 60,
}: LazyBackgroundProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const divRef = useRef<HTMLDivElement>(null);

  const getOptimizedUrl = (originalSrc: string) => {
    if (originalSrc.includes('unsplash.com')) {
      const url = new URL(originalSrc);
      url.searchParams.set('q', quality.toString());
      url.searchParams.set('fit', 'crop');
      return url.toString();
    }
    return originalSrc;
  };

  useEffect(() => {
    if (!divRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "100px",
      }
    );

    observer.observe(divRef.current);

    return () => {
      if (divRef.current) {
        observer.unobserve(divRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      const optimizedSrc = getOptimizedUrl(backgroundImage);
      
      const img = new Image();
      img.onload = () => {
        setIsLoaded(true);
      };
      img.src = optimizedSrc;
    }
  }, [isInView, backgroundImage]);

  const backgroundStyle = isLoaded
    ? {
        backgroundImage: `url(${getOptimizedUrl(backgroundImage)})`,
        ...style,
      }
    : {
        backgroundColor: '#f3f4f6',
        ...style,
      };

  return (
    <div
      ref={divRef}
      className={`transition-all duration-500 ${
        isLoaded ? "bg-opacity-100" : "bg-opacity-0"
      } ${className}`}
      style={backgroundStyle}
    >
      {children}
    </div>
  );
}