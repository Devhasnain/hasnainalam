import { serviceIconMap } from "@/utils/serviceIconMap";
import Link from "next/link";


type Props = {
  svc: any;
};
const ServiceCard = ({ svc }: Props) => {
  const Icon = serviceIconMap[svc.icon];

  return (
    <article className="group p-8 bg-gray-100 hover:bg-gray-200 transition-all duration-300 transform hover:-translate-y-1 relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-600/10 transition-colors" />
      <div className="p-3 bg-blue-100 w-max mb-6 group-hover:scale-110 transition-transform">
       {Icon && <Icon className="w-6 h-6 text-blue-400" />}
      </div>
      <h3 className="text-xl font-bold mb-3">
        <Link
          href={`/services/${svc.slug}`}
          className="hover:text-blue-600 transition-colors"
        >
          {svc.title}
        </Link>
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">
        {svc.shortDesc}
      </p>
      <Link
        href={`/services/${svc.slug}`}
        aria-label={`Read more about ${svc.title} service`}
        className="text-sm font-semibold text-blue-500 hover:text-blue-600 transition-colors flex items-center space-x-1 group/btn mt-5"
      >
        <span>Read more</span>
        <span className="inline-block group-hover/btn:translate-x-1 transition-transform duration-200">
          &rarr;
        </span>
      </Link>
    </article>
  );
};

export default ServiceCard;
