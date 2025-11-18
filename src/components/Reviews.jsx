import React from 'react';
import { Star, StarBorder } from '@mui/icons-material';

function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Sarah Mitchell",
      rating: 5,
      date: "2024-11-15",
      service: "Laptop Screen Repair",
      text: "These guys are just amazing. I spilled a cocktail on my MacBook Pro and 3 days later I decided to do something about it and called Enter Computers. I received a call from the specialist saying my laptop is ready for collection and in working condition 😊. Brilliant service from these guys and highly recommended!",
      verified: true
    },
    {
      id: 2,
      name: "James Thompson",
      rating: 5,
      date: "2024-10-22",
      service: "Data Recovery",
      text: "Thought I'd lost years of family photos when my hard drive crashed. Enter Computers recovered everything! Hassan was professional, honest about the chances, and the price was very reasonable. Can't thank them enough!",
      verified: true
    },
    {
      id: 3,
      name: "Raj Patel",
      rating: 5,
      date: "2024-09-18",
      service: "Gaming PC Build",
      text: "Had my dream gaming PC built here. They listened to my needs, stayed within budget, and the cable management is pristine. Runs every game on ultra settings. Best computer shop in Gravesend!",
      verified: true
    },
    {
      id: 4,
      name: "Emma Wilson",
      rating: 5,
      date: "2024-08-30",
      service: "Virus Removal",
      text: "My laptop was running so slow and had pop-ups everywhere. Fixed same day, running like new now. Very fair price at £45. Will definitely use again.",
      verified: true
    },
    {
      id: 5,
      name: "David Chen",
      rating: 5,
      date: "2024-07-12",
      service: "Business IT Support",
      text: "We use Enter Computers for all our office IT needs. Quick response times, professional service, and they explain everything in plain English. Highly recommended for local businesses.",
      verified: true
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className="d-flex align-items-center">
        {[...Array(5)].map((_, index) => (
          index < rating ? 
            <Star key={index} style={{ color: '#FFD700', fontSize: '1.2rem' }} /> :
            <StarBorder key={index} style={{ color: '#FFD700', fontSize: '1.2rem' }} />
        ))}
      </div>
    );
  };

  // Calculate average rating
  const avgRating = (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="reviews-section py-5" style={{ backgroundColor: 'rgba(26, 26, 26, 0.5)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="mb-3" style={{ color: 'var(--accent-green)' }}>Customer Reviews</h2>
          <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
            {renderStars(5)}
            <span className="fs-4" style={{ color: 'var(--text-primary)' }}>{avgRating}/5</span>
            <span style={{ color: 'var(--text-secondary)' }}>({reviews.length} reviews)</span>
          </div>
          <p style={{ color: 'var(--text-secondary)' }}>See what our customers say about our services</p>
        </div>

        <div className="row g-4">
          {reviews.map((review) => (
            <div key={review.id} className="col-lg-6">
              <div className="review-card h-100 p-4" style={{
                backgroundColor: 'rgba(30, 30, 30, 0.8)',
                borderRadius: '10px',
                border: '1px solid rgba(0, 255, 136, 0.2)',
                transition: 'all 0.3s ease'
              }}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="mb-1" style={{ color: 'var(--text-primary)' }}>{review.name}</h5>
                    <p className="mb-1 small" style={{ color: 'var(--accent-green)' }}>{review.service}</p>
                    <p className="mb-0 small" style={{ color: '#999' }}>
                      {new Date(review.date).toLocaleDateString('en-GB', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div className="text-end">
                    {renderStars(review.rating)}
                    {review.verified && (
                      <span className="badge bg-success small mt-1">Verified</span>
                    )}
                  </div>
                </div>
                <p className="mb-0" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  "{review.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a 
              href="https://www.google.com/search?q=enter+computers+gravesend+reviews" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-modern btn-outline"
            >
              Read More Reviews on Google
            </a>
            <a 
              href="https://www.yell.com/biz/enter-computers-gravesend-9288001/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-modern btn-outline"
            >
              View on Yell.com
            </a>
          </div>
        </div>

        {/* Schema Markup for Reviews */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Enter Computers",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": avgRating,
              "reviewCount": reviews.length,
              "bestRating": "5",
              "worstRating": "1"
            },
            "review": reviews.map(review => ({
              "@type": "Review",
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.rating,
                "bestRating": "5",
                "worstRating": "1"
              },
              "author": {
                "@type": "Person",
                "name": review.name
              },
              "datePublished": review.date,
              "reviewBody": review.text
            }))
          })
        }} />
      </div>
    </div>
  );
}

export default Reviews;