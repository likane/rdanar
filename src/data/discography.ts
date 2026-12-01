/** P = producer, E = engineer, M = mixer */
export type Role = 'P' | 'E' | 'M'

export interface Release {
  artist: string
  record: string
  roles: Role[]
  label: string
}

const r = (artist: string, record: string, roles: string, label: string): Release => ({
  artist,
  record,
  roles: roles.split('/') as Role[],
  label,
})

// Source: robindanar.com discography modal, deduplicated and cleaned up.
// Edit this list to update the site — order here is display order.
export const discography: Release[] = [
  r('Robin Danar', 'Altered States', 'P/E/M', 'Shanachie'),
  r('Big Star’s Third', 'Thank You, Friends: Big Star’s Third', 'E', 'Concord'),
  r('k.d. lang', 'Recollection', 'E', 'Nonesuch'),
  r('Suzanne Vega', 'Live', 'P/E/M', 'A&M'),
  r('Laurie Anderson', 'DVD', 'E', 'Warner Bros.'),
  r('Bonnie Raitt', 'The Blues (mini-series)', 'P/E', 'Wenders / Spielberg'),
  r('Los Lobos', 'The Blues (mini-series)', 'P/E', 'Wenders / Spielberg'),
  r('Macy Gray', 'Live Recordings', 'P/E', 'Epic'),
  r('Guided By Voices', 'Hot Freaks · Zoo Pie · Psychic Pilot Clocks Out', 'P/E/M', 'Matador'),
  r('Cat Power', 'BraveNewWorld.Net', 'P/E/M', 'Matador'),
  r('The Blue Nile', 'Seven A.M. (live)', 'E/M', 'Linn / Virgin'),
  r('The Go-Betweens', 'BraveNewWorld.Net', 'P/E/M', 'Beggars Banquet'),
  r('Robyn Hitchcock', 'BraveNewWorld.Net', 'P/E/M', 'Warner Bros.'),
  r('Will Oldham', 'BraveNewWorld.Net', 'P/E/M', 'Drag City'),
  r('Kristin Hersh', 'Live on BraveNewWorld.Net', 'P/E/M', '4AD'),
  r('Remy Zero', 'BraveNewWorld.Net', 'P/E/M', 'Elektra / Asylum'),
  r('Victoria Williams', 'Happy Come Home', 'E', 'Geffen'),
  r('Isidore (Remy Zero / Steve Kilbey)', 'Transmigration', 'P/E/M', 'Geffen'),
  r('The 88', 'Coming Home / That’s Not Enough', 'P/E/M', 'Island'),
  r('Grant-Lee Phillips', 'Live at McCabe’s', 'P/E/M', 'Self-released'),
  r('Shelby Lynne', 'Live at McCabe’s', 'P/E/M', 'Self-released'),
  r('Human Switchboard', 'Who’s Landing in My Hangar? Anthology 1977–1984', 'E', 'Bar/None'),
  r('Dana Pomfret', 'Float', 'M', 'Self-released'),
  r('Quincy Coleman', 'Owner of a Lonely Heart / L.A. Woman', 'P/E/M', 'Self-released'),
  r('Robert Bradley', 'Live on HORDE', 'E/M', 'RCA'),
  r('Lili Haydn', 'Wounded Dove', 'M', 'DreamWorks'),
  r('Judith Owen', 'Twelve Arrows', 'P/E/M', 'Dog On The Bed'),
  r('Kim Fox', 'Noble Mind', 'P/E/M', 'DreamWorks'),
  r('Cinerama', 'BraveNewWorld.Net', 'P/E/M', 'SpinART'),
  r('Diane Izzo', 'BraveNewWorld.Net', 'P/E/M', 'Sugarfree'),
  r('Gigolo Aunts', 'BraveNewWorld.Net', 'P/E/M', 'E Pluribus Unum'),
  r('Wanderlust', 'Years & Seconds · Vacant Lot · I’m Not You · Make You Shine · Bright Blue Sky', 'P/E/M', 'RCA'),
  r('Babe the Blue Ox', 'BraveNewWorld.Net', 'P/E/M', 'RCA'),
  r('Universal Honey', 'Earth Moon Transit', 'M', 'Alert'),
  r('Henry Olson', 'Straight Talkin’', 'E/M', 'Stinky Records'),
  r('(hed) p.e.', 'Live at the Whisky', 'P/E/M', 'Jive'),
  r('Abba Roland', 'Lucky Moon', 'P/E/M', 'Self-released'),
  r('House of Dreams', 'House of Dreams Live', 'P/E/M', 'RCA'),
  r('Two Dollar Guitar', 'BraveNewWorld.Net', 'E', 'Smells Like Records'),
  r('Various Artists', 'Live at the Bowery Ballroom', 'E', 'Self-released'),
  r('Various Artists', 'Nothing in Common', 'P', 'Tone Casualties'),
  r('The Pugs', 'Bite the Red Knife', 'P/E/M', 'Tone Casualties'),
  r('Sophie (Sol Seppy)', 'Sophie', 'P/E/M', 'Self-released'),
  r('Motel Girl', 'Motel Girl', 'P/E/M', 'Self-released'),
  r('Daniel Cartier', 'Daniel Cartier', 'P/E/M', 'A&M'),
  r('From Good Homes', 'Hick Pop Comin’ At Ya', 'P/E/M', 'Grrrrr Music'),
  // TODO(Robin): the original site shows "device-width" here — a formatting bug. Confirm the title.
  r('Rockapella', '[Title to confirm]', 'P/E/M', 'Imago'),
  r('Mr. Henry', 'As Good As The Ground / Jackhammer', 'P/E/M', 'Mighty Hudson / Deep South'),
  r('Travis Pickle', 'Travis Pickle', 'M', 'Pube Records'),
  r('Juliet’s Wishing Well', 'Embrace', 'M', 'Good Records'),
  r('Blue & Holding', 'Blue & Holding', 'P/E/M', 'Tone Casualties'),
  r('One', 'One Live', 'P/E/M', 'Mercury'),
  r('Grayson Hugh', 'Who Are You & How Are You', 'P/E/M', 'RCA'),
  r('Inasense', 'Inasense', 'P/E/M', 'Ripe & Ready'),
  r('Childhood', 'Julep', 'P/E/M', 'Self-released'),
  r('Absolute', 'Houdini’s Mirror', 'P/E/M', 'Mondo V'),
  r('Bigmouth', 'Bigmouth', 'P/E/M', 'Self-released'),
  r('Mommy', 'Mommy', 'P/E/M', 'Self-released'),
]

export const roleNames: Record<Role, string> = {
  P: 'Producer',
  E: 'Engineer',
  M: 'Mix',
}
