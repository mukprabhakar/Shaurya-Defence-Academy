import { Compass, ExternalLink, MapPin, Navigation } from "lucide-react";
import { campusLocation } from "@/lib/site";

export function CampusMap({
  academyName,
  addressLines,
}: {
  academyName: string;
  addressLines: string[];
}) {
  return (
    <section
      id="campus-map"
      aria-labelledby="campus-map-heading"
      className="border-t border-forest/12 bg-white py-14 lg:py-20"
    >
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between border border-forest/12 bg-paper p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="eyebrow">Campus location</span>
              <h2
                id="campus-map-heading"
                className="display-md mt-4 text-forest"
              >
                Visit the academy ground.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-steel">
                Counselling, document verification, and baseline physical screening take place at
                the campus on Hapur-Kithore Marg, Meerut.
              </p>

              <div className="mt-6 space-y-4 border-t border-forest/10 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      Address
                    </p>
                    <address className="mt-1 not-italic text-[14px] leading-relaxed text-forest">
                      <span className="font-semibold">{academyName}</span>
                      {addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass size={16} className="mt-0.5 shrink-0 text-olive" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-steel">
                      GPS coordinates
                    </p>
                    <p className="mt-1 font-mono text-[13px] text-forest">
                      {campusLocation.dms}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-steel/75">
                      {campusLocation.latitude}, {campusLocation.longitude}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-forest/10 pt-5">
              <a
                href={campusLocation.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Navigation size={13} aria-hidden="true" />
                Get directions
              </a>
              <a
                href={campusLocation.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark"
              >
                Open in Google Maps
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[340px] overflow-hidden border border-forest/12 bg-forest/5 sm:min-h-[420px] lg:col-span-7">
            <iframe
              title={`${academyName} campus location on Google Maps (${campusLocation.dms})`}
              src={campusLocation.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
