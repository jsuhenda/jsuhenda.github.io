import { useState } from 'react'
import { FaDiscord, FaSteam } from 'react-icons/fa'
import { SiChessdotcom } from "react-icons/si";
import { SiRiotgames } from 'react-icons/si'
import { FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi'
import { FaSpotify } from "react-icons/fa";

function GamingCard() {
    const [copied, setCopied] = useState('')

    async function copyUsername(platform: string, username: string) {
        try {
            await navigator.clipboard.writeText(username)
            setCopied(platform)

            setTimeout(() => {
                setCopied('')
            }, 2000)
        } catch {
            alert('Unable to copy username.')
        }
    }

    return (
        <article className="border border-neutral-800 rounded-xl p-6">

            <h3 className="text-xl font-medium">
                Gaming
            </h3>

            <p>
                Currently playing: Valorant, Teamfight Tactics
            </p>

            <div className="flex flex-col gap-4 mt-6">

                {/* Discord */}
                <button
                    onClick={() => copyUsername('discord', 'voltionz')}
                    className="flex items-center gap-4 text-left hover:text-accent transition-colors cursor-pointer"
                >
                    <FaDiscord className="text-2xl" />

                    <div className="flex-1">
                        <p className="text-sm">Discord</p>
                        <p className="text-muted text-xs">
                            voltionz
                        </p>
                    </div>

                    {copied === 'discord' ? <FiCheck /> : <FiCopy />}
                </button>

                {/* Riot Games */}
                <button
                    onClick={() => copyUsername('riot', 'cosmol#8888')}
                    className="flex items-center gap-4 text-left hover:text-accent transition-colors cursor-pointer"
                >
                    <SiRiotgames className="text-2xl" />

                    <div className="flex-1">
                        <p className="text-sm">Riot Games</p>
                        <p className="text-muted text-xs">
                            cosmol#8888
                        </p>
                    </div>

                    {copied === 'riot' ? <FiCheck /> : <FiCopy />}
                </button>
                

                {/* Steam */}
                <a
                    href="https://steamcommunity.com/id/skyloxxuniverse/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 hover:text-accent transition-colors"
                >
                    <FaSteam className="text-2xl" />

                    <div className="flex-1">
                        <p className="text-sm">Steam</p>
                        <p className="text-muted text-xs">
                            cosmol
                        </p>
                    </div>
                

                    <FiArrowUpRight />
                </a>

                {/* Chess */}
                <a
                    href="https://www.chess.com/member/cosmollchess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 hover:text-accent transition-colors"
                >
                    <SiChessdotcom className="text-2xl" />

                    <div className="flex-1">
                        <p className="text-sm">Chess.com</p>
                        <p className="text-muted text-xs">
                            cosmollchess
                        </p>
                    </div>
                

                    <FiArrowUpRight />
                </a>

                {/* Spotify */}
                <a
                    href="https://open.spotify.com/user/skyloxxuniverse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 hover:text-accent transition-colors"
                >
                    <FaSpotify className="text-2xl" />

                    <div className="flex-1">
                        <p className="text-sm">Spotify</p>
                        <p className="text-muted text-xs">
                            Jensen Suhenda
                        </p>
                    </div>
                

                    <FiArrowUpRight />
                </a>


            </div>
        </article>
    )
}

export default GamingCard