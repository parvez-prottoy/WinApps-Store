import Testimonial from "./Testimonial";

export default function Testimonials() {
  return (
    <section className="bg-primary-300 p-10 rounded-md mt-14">
      <h1 className="text-3xl font-bold">Testimonials</h1>
      <hr className="my-6 text-gray-400" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8">
        <Testimonial
          name="Parth Panchal"
          text="He offers the best possible service to his clients, that I have seen. As a Sales professional myself, I can fully appreciate that his real goal is client satisfaction, who really cares about the client needs and does his (and his team does) his very best to achieve this."
        />
        <Testimonial
          name="Jonathan Doe"
          text="He and his awesome legal staff relieved me of my worries and the stress of dealing with the insurance company so I could focus on my recovery. All of my questions, phone calls and concerns were promptly addressed in a professional and caring manner."
        />
        <Testimonial
          name="John Doe"
          text="My advice to anyone is if you even think you are in need of legal representation don’t hesitate to hire Attorney Jason. Recently I had a family member that was facing some pretty serious legal issues. I decided I needed to invest in an attorney to prevent this family member from facing potential life altering charges."
        />
      </div>
    </section>
  );
}
