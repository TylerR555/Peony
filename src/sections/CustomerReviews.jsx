import { tree1 } from "../assets/images";
import { ReviewCard } from "../components";
import { reviews } from "../constants";

const CustomerReviews = () => {
  return (
    <section className="relative overflow-hidden max-container">
      <img
        src={tree1}
        alt="sakura tree"
        className="absolute -left-20 bottom-0 h-[700px] object-fill z-0"
      />
      <div className="relative z-10 flex flex-col items-center justify-center py-10">
        <h3 className="text-4xl font-bold text-center font-italiana">
          What Our
          <span className="text-coral-red"> Customers </span>
          Say?
        </h3>
        <p className="max-w-lg m-auto mt-4 text-center info-text">
          Hear genuine stories from our satisfied customers about their
          exceptional experiences with us.
        </p>

        <div className="flex flex-wrap items-center justify-center mt-24 gap-14">
          {reviews.map((review, index) => (
            <ReviewCard
              key={index}
              imgURL={review.imgURL}
              customerName={review.customerName}
              rating={review.rating}
              feedback={review.feedback}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
