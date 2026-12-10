import type { NextConfig } from 'next';
import { withSerwist } from "@serwist/turbopack";
import { cardRedirects, setRedirects } from './src/lib/cardRedirects';

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: false,
    cacheLife: {
        // Catalog pages (cards/sets) are essentially immutable on the server.
        // Visible prices already stream client-side from R2/IndexedDB; only
        // JSON-LD sees MarketStats. The stock `weeks` profile revalidates in
        // the background every 7 days, which at ~22k pages is thousands of
        // Fluid CPU re-renders per day. Stretch revalidate to 30 days.
        catalog: {
            stale: 60 * 60 * 24 * 7, // client router may keep for 7 days
            revalidate: 60 * 60 * 24 * 30, // background refresh monthly
            expire: 60 * 60 * 24 * 90 // hard expire after 90 days
        }
    },
    async redirects() {
        // Dedupe + set-consolidation pipelines: 301s for merged card URLs and
        // absorbed set shells (see src/lib/cardRedirects.ts)
        return [...cardRedirects, ...setRedirects].map(({ source, destination }) => ({
            source,
            destination,
            permanent: true
        }));
    },
    images: {
        loader: 'custom',
        loaderFile: './src/lib/loader.ts'
        // remotePatterns: [
        //     {
        //         protocol: 'https',
        //         hostname: 'assets.cardledger.io',
        //         port: '',
        //         pathname: '/**'
        //     }
        // ],
        // // Use Next.js image optimization
        // unoptimized: false,
    }
};
export default withSerwist(nextConfig);
