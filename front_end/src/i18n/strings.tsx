import type { ReactNode } from 'react';

import { GROUP_LABELS, type Group } from '../data/demography_groups';
import type { SourceId } from '../data/journey_to_crime';
import type { Lang } from './language';

// Every piece of interface text, in English and Brazilian Portuguese.
// Values with numbers in them are functions; numbers arrive already formatted for the language.
// Crime types and trip labels come from the data in English, and are looked up by that name.

const en = {
    meta: {
        title: 'UK Crime Map: England & Wales',
        description: 'Interactive map of street-level crime in England and Wales, month by month, with 2021 census ethnicity and household deprivation.',
    },
    app: {
        skip: 'Skip to map controls',
        map: 'Map',
        details: 'Details',
        tab_area: 'Area',
        tab_overview: 'Overview',
        tab_insights: 'Insights',
        loading: 'Loading…',
        loading_map: 'Loading map data…',
        loading_month: (month: string) => `Loading ${month}…`,
        selected: (name: string) => `Selected ${name}`,
        showing: (month: string) => `Showing ${month}`,
        load_error: (message: string) => `Couldn't load the data: ${message}`,
    },
    header: {
        name: 'UK Crime Map',
        tagline: 'Street-level crime in England & Wales, with the 2021 census',
    },
    links: {
        portfolio: 'Portfolio',
        portfolio_title: 'Portfolio: gmagellan.dev',
        github_title: 'Source code on GitHub',
        new_tab: ' (opens in a new tab)',
        to_dark: 'Switch to dark mode',
        to_light: 'Switch to light mode',
        // Read by someone who may not know the current language, so it's in both
        to_other_language: 'Ver em português (switch to Portuguese)',
    },
    month: {
        label: 'Month',
        previous: 'Previous month',
        next: 'Next month',
        showing: 'Showing',
    },
    sidebar: {
        label: 'Map controls and details',
        collapse: 'Collapse panel',
        expand: 'Expand panel',
    },
    search: {
        label: 'Find a neighbourhood',
        placeholder: 'Town, council or LSOA code',
        hint: 'Type at least two letters, then use the arrow keys and Enter to choose.',
        found: (count: number, formatted: string) => `${formatted} neighbourhood${count === 1 ? '' : 's'} found`,
        results: 'Neighbourhoods',
        more: (formatted: string) => `${formatted} more: keep typing to narrow down`,
    },
    map: {
        description:
            'Map of England and Wales, each neighbourhood coloured by the selected layer. ' +
            'Arrow keys pan and plus and minus zoom. To select a neighbourhood with the keyboard, ' +
            'use "Find a neighbourhood" in the panel.',
        no_webgl: 'This map needs WebGL 2, which this browser or device has turned off.',
        zoom_in: 'Zoom in',
        zoom_out: 'Zoom out',
        attribution: 'Toggle attribution',
    },
    layers: {
        label: 'Map layer',
        shows: 'Map shows',
        group: 'Group',
        no_data: 'No data',
        overlays: { crime: 'Crime', deprivation: 'Deprivation', ethnicity: 'Ethnicity' },
        crime_title: (month: string) => `Crimes recorded · ${month}`,
        deprivation_title: 'Household deprivation score · Census 2021',
        ethnicity_title: (group: string) => `${group} residents · Census 2021`,
        no_data_month: 'no data this month',
        crimes: (count: number, formatted: string) => `${formatted} crime${count === 1 ? '' : 's'}`,
        deprivation_value: (score: string) => `deprivation ${score}`,
    },
    overview: {
        heading: (month: string) => `England & Wales · ${month}`,
        crimes: 'Crimes recorded',
        with_data: 'Neighbourhoods with data',
        hint: 'Select a neighbourhood on the map, or find one by name above, to see its crime and census details.',
        by_type: 'Crimes by type this month',
        grey: "Grey areas on the map: their police force didn't publish crime by neighbourhood this month.",
    },
    area: {
        back: 'England & Wales',
        back_title: 'Back to England & Wales (Esc)',
        residents: 'Residents',
        crimes: 'Crimes',
        per_1000: 'Per 1,000',
        no_data: "This area's police force didn't publish crime by neighbourhood for this month, so there is no crime data to show.",
        most_common: 'Most common',
        crimes_section: 'Crimes this month',
        no_crimes: 'No crimes recorded this month.',
        residents_count: (formatted: string) => `${formatted} residents`,
        by_group: 'Residents by ethnic group (Census 2021)',
        deprivation_levels: ['Not deprived', '1 dimension', '2 dimensions', '3 dimensions', 'All 4 dimensions'],
        households_count: (formatted: string) => `${formatted} households`,
        by_deprivation: 'Households by deprivation (Census 2021)',
        score: (score: ReactNode) => (
            <>Score {score}: the average number of ways (employment, education, health, housing) a household here is deprived.</>
        ),
        share_of_country: (local: string, country: string) =>
            `${local} of ${country} crimes recorded in England & Wales this month`,
    },
    measure: {
        label: 'Measure',
        mix: 'Share of local crime',
        rate: 'Per 1,000 residents',
    },
    panels: {
        rho_across: (areas: string) => `Spearman ρ across ${areas} neighbourhoods`,
        not_individuals:
            'This describes neighbourhoods, not individuals: it says nothing about who committed the crimes. ' +
            'Crime is recorded where it happens, and deprivation, population density and city-centre footfall drive much of it.',
    },
    correlation: {
        title: 'Crime and neighbourhood ethnic makeup',
        note:
            'Each bar shows whether neighbourhoods where a group makes up more of the residents tend to record ' +
            'more (red) or less (blue) crime per 1,000 residents.',
        row_title: (group: string, more: boolean, rho: string) =>
            `Neighbourhoods where more of the residents are ${group} tend to record ${more ? 'more' : 'less'} crime per resident (ρ = ${rho})`,
    },
    crime_group: {
        title: 'Crime types and neighbourhood ethnic makeup',
        mix: 'How much of a neighbourhood\'s recorded crime is this type. Removes the effect of cities simply having more crime of every kind.',
        rate: 'Crimes of this type per 1,000 residents. Mostly reflects city centres having more crime of every kind, so groups that live mostly in cities lead most rows.',
        note:
            'Each row names the group that makes up more of the residents in neighbourhoods where that crime type ' +
            'is more common, followed by the next two.',
        tie: '≈ tie',
        weak: 'weak',
    },
    deprivation: {
        title: 'Crime and household deprivation',
        subtitle: (month: string, rho: string) => `${month} · Spearman ρ ${rho} across neighbourhoods`,
        mix: 'Whether this type makes up more of the recorded crime in more deprived neighbourhoods, whatever their total.',
        rate: 'Whether more deprived neighbourhoods record more of this type per 1,000 residents.',
        deciles_note:
            'Neighbourhoods split into ten equal groups by their deprivation score: the average number of ways ' +
            '(employment, education, health, housing) a household there is deprived, from the 2021 census.',
        by_type: (from: string, to: string) => `By crime type · ${from} – ${to}`,
        row_title: (crime: string, rho: string) => `${crime}: ρ = ${rho} with the deprivation score`,
        note:
            "Like the other panels this describes neighbourhoods, not individuals: it doesn't say deprived people " +
            'commit more crime. Deprived areas also differ in policing, reporting, density and footfall.',
        most_deprived: 'Most deprived tenth',
        tenth: (decile: number) => `Tenth ${decile} of 10`,
        score_range: (min: string, max: string) => ` · score ${min}–${max}`,
        per_1000: ' per 1,000',
        chart_label: 'Crimes per 1,000 residents by deprivation decile',
        bar_label: (decile: number, rate: string) => `Tenth ${decile} of 10: ${rate} crimes per 1,000 residents`,
        least: '← least deprived',
        most: 'most deprived →',
        ratio: (ratio: string) => (
            <>The most deprived tenth records <strong>{ratio}×</strong> the crime per resident of the least deprived tenth.</>
        ),
    },
    adjusted: {
        title: 'Ethnic makeup, accounting for deprivation',
        subtitle: (month: string, areas: string) => `${month} · partial Spearman ρ across ${areas} neighbourhoods`,
        intro: (rho: string) =>
            'Some groups live in more deprived areas more often, and deprivation goes with more recorded crime ' +
            `(ρ ${rho}). This takes that shared part out of each group's correlation.`,
        before: 'Before',
        after: 'After accounting for deprivation',
        row_title: (group: string, before: string, after: string, with_deprivation: string) =>
            `${group}\nBefore: ρ = ${before}\nAfter accounting for deprivation: ρ = ${after}\n` +
            `This group's share vs. deprivation: ρ = ${with_deprivation}`,
        row_label: (before: string) => `: before ${before}, after accounting for deprivation`,
        summary: (shrunk: number, total: number) => (
            <>For <strong>{shrunk} of {total}</strong> groups the link with crime gets weaker once deprivation is accounted for.</>
        ),
        note:
            "What's left is still about neighbourhoods, not people, and still includes everything else that differs " +
            'between them (city centres, footfall, policing). Only deprivation, as measured by the census, is ' +
            'taken out, and only its steady, rising-together part.',
    },
    distance: {
        title: 'How far do offenders travel?',
        subtitle: 'Published journey-to-crime research',
        half_under: (km: string) => `of crime trips under ${km}`,
        burglary: 'median trip to a burglary',
        width: 'width of a typical neighbourhood here',
        source_west_midlands: 'West Midlands Police',
        source_denmark: 'Denmark',
        source_this_map: 'This map',
        chart_title: 'Distance from home to the crime',
        hover_hint: 'Hover a row for its numbers.',
        hovered: (label: ReactNode, median: ReactNode, range?: [string, string]) => (
            <>
                {label}: half of trips under {median}
                {range && <>, middle half {range[0]}–{range[1]}</>}
            </>
        ),
        row_label: (median: string, range?: [string, string]) =>
            `: median ${median}${range ? `, middle half of trips ${range[0]} to ${range[1]}` : ''}`,
        legend_middle: 'Middle half of trips',
        legend_median: 'Median',
        legend_width: 'Typical neighbourhood width',
        meaning_title: 'What it means for this map',
        meaning: (
            <>
                Most crime happens fairly close to the offender's home, so looking at crime by neighbourhood makes
                sense. But even a short trip of 1–2 km crosses several neighbourhoods on this map, so the people
                living where a crime is recorded are usually <strong>not</strong> the people who committed it, and
                nothing here records who did.
            </>
        ),
        averages: (citation: ReactNode) => (
            <>
                Averages also hide a lot: counting each offender once, only a few prolific offenders show the
                classic "most crimes close to home" pattern ({citation}).
            </>
        ),
        sources: 'Sources',
        sources_note: 'Distances are straight lines from home to the crime. Studies differ in place, period and method, so compare within a study, not across.',
        source_labels: {
            sorensen: 'Denmark, residential burglary',
            lentz: 'United States suburb, all offences',
            west_midlands: 'West Midlands Police',
            townsley: 'Townsley & Sidebottom (2010)',
        } satisfies Record<SourceId, string> as Record<SourceId, string>,
        trips: {} as Record<string, string>,
    },
    groups: GROUP_LABELS as Record<Group, string>,
    crime_types: {} as Record<string, string>,
};

export type Strings = typeof en;

const pt: Strings = {
    meta: {
        title: 'Mapa do Crime no Reino Unido: Inglaterra e País de Gales',
        description: 'Mapa interativo dos crimes registrados por rua na Inglaterra e no País de Gales, mês a mês, com etnia e privação domiciliar do censo de 2021.',
    },
    app: {
        skip: 'Pular para os controles do mapa',
        map: 'Mapa',
        details: 'Detalhes',
        tab_area: 'Área',
        tab_overview: 'Visão geral',
        tab_insights: 'Análises',
        loading: 'Carregando…',
        loading_map: 'Carregando dados do mapa…',
        loading_month: month => `Carregando ${month}…`,
        selected: name => `${name} selecionado`,
        showing: month => `Mostrando ${month}`,
        load_error: message => `Não foi possível carregar os dados: ${message}`,
    },
    header: {
        name: 'Mapa do Crime UK',
        tagline: 'Crimes por rua na Inglaterra e no País de Gales, com o censo de 2021',
    },
    links: {
        portfolio: 'Portfólio',
        portfolio_title: 'Portfólio: gmagellan.dev',
        github_title: 'Código-fonte no GitHub',
        new_tab: ' (abre em uma nova aba)',
        to_dark: 'Mudar para o modo escuro',
        to_light: 'Mudar para o modo claro',
        to_other_language: 'Switch to English (mudar para inglês)',
    },
    month: {
        label: 'Mês',
        previous: 'Mês anterior',
        next: 'Próximo mês',
        showing: 'Mostrando',
    },
    sidebar: {
        label: 'Controles e detalhes do mapa',
        collapse: 'Recolher painel',
        expand: 'Expandir painel',
    },
    search: {
        label: 'Encontrar um bairro',
        placeholder: 'Cidade, distrito ou código LSOA',
        hint: 'Digite pelo menos duas letras e use as setas e Enter para escolher.',
        found: (count, formatted) => `${formatted} ${count === 1 ? 'bairro encontrado' : 'bairros encontrados'}`,
        results: 'Bairros',
        more: formatted => `Mais ${formatted}: continue digitando para refinar`,
    },
    map: {
        description:
            'Mapa da Inglaterra e do País de Gales, com cada bairro colorido pela camada selecionada. ' +
            'As setas movem o mapa e mais e menos aplicam zoom. Para selecionar um bairro pelo teclado, ' +
            'use "Encontrar um bairro" no painel.',
        no_webgl: 'Este mapa precisa de WebGL 2, que está desativado neste navegador ou dispositivo.',
        zoom_in: 'Aproximar',
        zoom_out: 'Afastar',
        attribution: 'Mostrar ou ocultar créditos',
    },
    layers: {
        label: 'Camada do mapa',
        shows: 'O mapa mostra',
        group: 'Grupo',
        no_data: 'Sem dados',
        overlays: { crime: 'Crime', deprivation: 'Privação', ethnicity: 'Etnia' },
        crime_title: month => `Crimes registrados · ${month}`,
        deprivation_title: 'Índice de privação domiciliar · Censo 2021',
        ethnicity_title: group => `Moradores ${group} · Censo 2021`,
        no_data_month: 'sem dados neste mês',
        crimes: (count, formatted) => `${formatted} ${count === 1 ? 'crime' : 'crimes'}`,
        deprivation_value: score => `privação ${score}`,
    },
    overview: {
        heading: month => `Inglaterra e País de Gales · ${month}`,
        crimes: 'Crimes registrados',
        with_data: 'Bairros com dados',
        hint: 'Selecione um bairro no mapa, ou procure um pelo nome acima, para ver os dados de crime e do censo.',
        by_type: 'Crimes por tipo neste mês',
        grey: 'Áreas cinza no mapa: a polícia local não publicou os crimes por bairro neste mês.',
    },
    area: {
        back: 'Inglaterra e País de Gales',
        back_title: 'Voltar para Inglaterra e País de Gales (Esc)',
        residents: 'Moradores',
        crimes: 'Crimes',
        per_1000: 'Por 1.000',
        no_data: 'A polícia desta área não publicou os crimes por bairro neste mês, então não há dados de crime para mostrar.',
        most_common: 'Mais comum',
        crimes_section: 'Crimes neste mês',
        no_crimes: 'Nenhum crime registrado neste mês.',
        residents_count: formatted => `${formatted} moradores`,
        by_group: 'Moradores por grupo étnico (Censo 2021)',
        deprivation_levels: ['Sem privação', '1 dimensão', '2 dimensões', '3 dimensões', 'Todas as 4 dimensões'],
        households_count: formatted => `${formatted} domicílios`,
        by_deprivation: 'Domicílios por privação (Censo 2021)',
        score: score => (
            <>Índice {score}: o número médio de formas (emprego, educação, saúde, moradia) em que um domicílio daqui é privado.</>
        ),
        share_of_country: (local, country) =>
            `${local} de ${country} crimes registrados na Inglaterra e no País de Gales neste mês`,
    },
    measure: {
        label: 'Medida',
        mix: 'Parcela do crime local',
        rate: 'Por 1.000 moradores',
    },
    panels: {
        rho_across: areas => `ρ de Spearman em ${areas} bairros`,
        not_individuals:
            'Isto descreve bairros, não indivíduos: não diz nada sobre quem cometeu os crimes. ' +
            'O crime é registrado onde acontece, e a privação, a densidade populacional e o movimento dos centros urbanos explicam boa parte dele.',
    },
    correlation: {
        title: 'Crime e composição étnica dos bairros',
        note:
            'Cada barra mostra se os bairros onde um grupo é uma parcela maior dos moradores tendem a registrar ' +
            'mais (vermelho) ou menos (azul) crimes por 1.000 moradores.',
        row_title: (group, more, rho) =>
            `Bairros com mais moradores do grupo ${group} tendem a registrar ${more ? 'mais' : 'menos'} crimes por morador (ρ = ${rho})`,
    },
    crime_group: {
        title: 'Tipos de crime e composição étnica dos bairros',
        mix: 'Quanto do crime registrado no bairro é deste tipo. Remove o efeito de as cidades simplesmente terem mais crimes de todos os tipos.',
        rate: 'Crimes deste tipo por 1.000 moradores. Reflete principalmente os centros urbanos terem mais crimes de todos os tipos, por isso os grupos que vivem sobretudo em cidades lideram a maioria das linhas.',
        note:
            'Cada linha mostra o grupo que forma uma parcela maior dos moradores nos bairros onde aquele tipo de crime ' +
            'é mais comum, seguido dos dois seguintes.',
        tie: '≈ empate',
        weak: 'fraco',
    },
    deprivation: {
        title: 'Crime e privação domiciliar',
        subtitle: (month, rho) => `${month} · ρ de Spearman ${rho} entre bairros`,
        mix: 'Se este tipo representa uma parcela maior do crime registrado nos bairros mais privados, qualquer que seja o total.',
        rate: 'Se os bairros mais privados registram mais crimes deste tipo por 1.000 moradores.',
        deciles_note:
            'Bairros divididos em dez grupos iguais pelo índice de privação: o número médio de formas ' +
            '(emprego, educação, saúde, moradia) em que um domicílio dali é privado, segundo o censo de 2021.',
        by_type: (from, to) => `Por tipo de crime · ${from} – ${to}`,
        row_title: (crime, rho) => `${crime}: ρ = ${rho} com o índice de privação`,
        note:
            'Como nos outros painéis, isto descreve bairros, não indivíduos: não diz que pessoas em situação de privação ' +
            'cometem mais crimes. Áreas privadas também diferem em policiamento, notificação, densidade e movimento.',
        most_deprived: 'Décimo mais privado',
        tenth: decile => `Décimo ${decile} de 10`,
        score_range: (min, max) => ` · índice ${min}–${max}`,
        per_1000: ' por 1.000',
        chart_label: 'Crimes por 1.000 moradores por decil de privação',
        bar_label: (decile, rate) => `Décimo ${decile} de 10: ${rate} crimes por 1.000 moradores`,
        least: '← menos privado',
        most: 'mais privado →',
        ratio: ratio => (
            <>O décimo mais privado registra <strong>{ratio}×</strong> o crime por morador do décimo menos privado.</>
        ),
    },
    adjusted: {
        title: 'Composição étnica, descontando a privação',
        subtitle: (month, areas) => `${month} · ρ de Spearman parcial em ${areas} bairros`,
        intro: rho =>
            'Alguns grupos vivem com mais frequência em áreas mais privadas, e a privação acompanha mais crime registrado ' +
            `(ρ ${rho}). Aqui essa parte em comum é retirada da correlação de cada grupo.`,
        before: 'Antes',
        after: 'Depois de descontar a privação',
        row_title: (group, before, after, with_deprivation) =>
            `${group}\nAntes: ρ = ${before}\nDepois de descontar a privação: ρ = ${after}\n` +
            `Parcela deste grupo vs. privação: ρ = ${with_deprivation}`,
        row_label: before => `: antes ${before}, depois de descontar a privação`,
        summary: (shrunk, total) => (
            <>Para <strong>{shrunk} de {total}</strong> grupos a relação com o crime fica mais fraca depois de descontar a privação.</>
        ),
        note:
            'O que sobra ainda é sobre bairros, não pessoas, e ainda inclui tudo o mais que os diferencia ' +
            '(centros urbanos, movimento, policiamento). Só a privação, como medida pelo censo, é retirada, ' +
            'e só a parte em que ela sobe junto de forma constante.',
    },
    distance: {
        title: 'Até onde os infratores se deslocam?',
        subtitle: 'Pesquisas publicadas sobre o trajeto até o crime',
        half_under: km => `dos trajetos até o crime com menos de ${km}`,
        burglary: 'trajeto mediano até um arrombamento',
        width: 'largura de um bairro típico aqui',
        source_west_midlands: 'Polícia de West Midlands',
        source_denmark: 'Dinamarca',
        source_this_map: 'Este mapa',
        chart_title: 'Distância de casa até o crime',
        hover_hint: 'Passe o mouse sobre uma linha para ver os números.',
        hovered: (label, median, range) => (
            <>
                {label}: metade dos trajetos com menos de {median}
                {range && <>, metade central {range[0]}–{range[1]}</>}
            </>
        ),
        row_label: (median, range) =>
            `: mediana ${median}${range ? `, metade central dos trajetos de ${range[0]} a ${range[1]}` : ''}`,
        legend_middle: 'Metade central dos trajetos',
        legend_median: 'Mediana',
        legend_width: 'Largura típica de um bairro',
        meaning_title: 'O que isso significa para este mapa',
        meaning: (
            <>
                A maior parte dos crimes acontece bem perto da casa do infrator, então faz sentido olhar o crime por
                bairro. Mas mesmo um trajeto curto de 1–2 km atravessa vários bairros deste mapa, então quem mora onde
                um crime é registrado normalmente <strong>não</strong> é quem o cometeu, e nada aqui registra quem foi.
            </>
        ),
        averages: citation => (
            <>
                As médias também escondem muita coisa: contando cada infrator uma vez, só alguns infratores
                reincidentes mostram o padrão clássico de "a maioria dos crimes perto de casa" ({citation}).
            </>
        ),
        sources: 'Fontes',
        sources_note: 'As distâncias são em linha reta, de casa até o crime. Os estudos diferem em local, período e método, então compare dentro de um mesmo estudo, não entre eles.',
        source_labels: {
            sorensen: 'Dinamarca, arrombamento residencial',
            lentz: 'Subúrbio dos Estados Unidos, todos os delitos',
            west_midlands: 'Polícia de West Midlands',
            townsley: 'Townsley & Sidebottom (2010)',
        },
        trips: {
            'Cellars & lofts': 'Porões e sótãos',
            'Apartments': 'Apartamentos',
            'Houses': 'Casas',
            'All burglaries': 'Todos os arrombamentos',
            'Garages & sheds': 'Garagens e galpões',
            'Farms': 'Fazendas',
            'Holiday homes': 'Casas de veraneio',
            'Violent offences': 'Delitos violentos',
            'Disorder offences': 'Perturbação da ordem',
            'Property offences': 'Delitos contra o patrimônio',
        },
    },
    groups: {
        british: 'Branco britânico',
        irish: 'Branco irlandês',
        non_british_white: 'Outro branco',
        gypsy: 'Cigano, viajante e roma',
        south_asian: 'Sul-asiático',
        chinese: 'Chinês',
        other_asian: 'Outro asiático',
        black: 'Negro',
        asian_white: 'Misto branco e asiático',
        black_white: 'Misto branco e negro',
        mixed: 'Outro misto',
        arab: 'Árabe',
        other: 'Outro',
    },
    // Police.uk's categories
    crime_types: {
        'Violence and sexual offences': 'Violência e crimes sexuais',
        'Anti-social behaviour': 'Comportamento antissocial',
        'Public order': 'Perturbação da ordem pública',
        'Shoplifting': 'Furto em lojas',
        'Bicycle theft': 'Furto de bicicleta',
        'Burglary': 'Arrombamento',
        'Criminal damage and arson': 'Dano e incêndio criminoso',
        'Other theft': 'Outros furtos',
        'Possession of weapons': 'Porte de armas',
        'Vehicle crime': 'Crimes com veículos',
        'Other crime': 'Outros crimes',
        'Robbery': 'Roubo',
        'Drugs': 'Drogas',
        'Theft from the person': 'Furto à pessoa',
    },
};

export const STRINGS: Record<Lang, Strings> = { en, pt };

/** A crime type's name in the interface language (the data has them in English) */
export const crime_type_name = (t: Strings, name: string) => t.crime_types[name] ?? name;

/** A journey-to-crime trip label in the interface language */
export const trip_name = (t: Strings, label: string) => t.distance.trips[label] ?? label;
