import React, { useState, useEffect } from 'react';
import { Box, Skeleton } from '@mui/material';

const LazyImage = ({ 
  src, 
  alt, 
  style = {}, 
  placeholderHeight = 200,
  loading = 'lazy',
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(loading === 'eager' ? src : null);

  useEffect(() => {
    // If loading is eager, we've already set the src
    if (loading === 'eager') {
      return;
    }

    // For lazy loading, create an observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // When image is in viewport
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.disconnect();
        }
      });
    }, {
      rootMargin: '200px 0px', // Start loading when image is 200px from viewport
      threshold: 0.01
    });

    // Get the current element to observe
    const element = document.getElementById(`lazy-image-${alt.replace(/\s+/g, '-').toLowerCase()}`);
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
      observer.disconnect();
    };
  }, [src, alt, loading]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <Box 
      id={`lazy-image-${alt.replace(/\s+/g, '-').toLowerCase()}`}
      position="relative"
      height={!isLoaded ? placeholderHeight : 'auto'}
    >
      {!isLoaded && (
        <Skeleton 
          variant="rectangular" 
          width="100%" 
          height={placeholderHeight}
          animation="wave"
          sx={{ position: 'absolute', top: 0, left: 0 }}
        />
      )}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={alt}
          style={{
            opacity: isLoaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
            ...style
          }}
          onLoad={handleImageLoad}
          {...props}
        />
      )}
    </Box>
  );
};

export default LazyImage;
