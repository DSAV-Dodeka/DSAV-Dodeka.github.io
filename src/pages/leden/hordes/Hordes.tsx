import PageTitle from "$components/PageTitle";
import { useSessionInfo, usePrivate } from "$functions/query.ts";
import { PrivateKeyNotSetError } from "$functions/backend.ts";
import HordesContentNl from "$content/Hordes.json";
import HordesContentEn from "$content/Hordes.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import Horde from "./components/Horde";
import "./Hordes.scss";

type HordesJoinMap = Record<string, string>;

const hordesStrings = {
    nl: {
        loading: "Laden...",
        loginRequired: "Deze pagina is helaas niet toegankelijk als je niet ingelogd bent. Log in om deze pagina te kunnen bekijken.",
    },
    en: {
        loading: "Loading...",
        loginRequired: "This page is unfortunately not accessible if you are not logged in. Please log in to view this page.",
    },
};

const Hordes = () => {
    const { data: session, isLoading: sessionLoading } = useSessionInfo();
    const loggedIn = !!session;
    const joinQuery = usePrivate<HordesJoinMap>("hordes_join", loggedIn);
    const HordesContent = useContent(HordesContentNl, HordesContentEn);
    const nav = useT(navStrings);
    const s = useT(hordesStrings);

    if (sessionLoading) {
        return (
            <>
                <PageTitle title={nav.hordes} />
                <p className="hordes_status">{s.loading}</p>
            </>
        );
    }

    if (!loggedIn) {
        return (
            <>
                <PageTitle title={nav.hordes} />
                <p className="hordes_status">{s.loginRequired}</p>
            </>
        );
    }

    const joinMap: HordesJoinMap =
        joinQuery.error instanceof PrivateKeyNotSetError ? {} : (joinQuery.data ?? {});

    return (
        <>
            <PageTitle title={nav.hordes} />
            <div className="hordes_container">
                {HordesContent.hordes.map((horde, i) => {
                    const join = joinMap[horde.naam];
                    return (
                        <Horde
                            key={`${horde.naam}-${i}`}
                            {...horde}
                            {...(join ? { join } : {})}
                        />
                    );
                })}
            </div>
        </>
    );
};

export default Hordes;
