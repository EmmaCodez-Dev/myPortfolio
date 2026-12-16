const PortfolioLoader = () => (
    <main
        className="grid min-h-screen place-items-center overflow-hidden bg-ink bg-[linear-gradient(rgb(255_255_255/.025)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.025)_1px,transparent_1px)] bg-[size:56px_56px] px-6 py-10 text-center supports-[height:100svh]:min-h-[100svh]"
        aria-labelledby="progress-title"
    >
        <div className="flex w-full max-w-[520px] flex-col items-center">
            <p className="mb-[42px] font-display text-sm font-extrabold tracking-[0.12em] text-paper sm:mb-[52px]">
                EMMACODEZ<span className="text-[#a9d879]">.</span>
            </p>

            <div
                className="relative mb-8 grid size-[76px] place-items-center"
                role="status"
                aria-label="Portfolio is in progress"
            >
        <span
            className="absolute inset-0 animate-[spin_1.8s_linear_infinite] rounded-full border border-line border-t-[#a9d879] border-r-[#a9d879] motion-reduce:animate-none"
            aria-hidden="true"
        />
                <span
                    className="grid size-[52px] place-items-center rounded-full border border-line font-display text-xl font-bold text-paper"
                    aria-hidden="true"
                >
          E
        </span>
            </div>

            <p className="mb-[14px] flex items-center gap-[9px] text-[10px] font-semibold tracking-[0.14em] text-mute">
                <span className="size-[7px] animate-pulse rounded-full bg-[#a9d879] shadow-[0_0_12px_#a9d879b3] motion-reduce:animate-none"/>
                CURRENTLY BUILDING
            </p>
            <h1
                id="progress-title"
                className="font-display text-[38px] leading-[1.02] font-bold text-paper sm:text-[48px] lg:text-[58px]"
            >
                A portfolio is
                <br/>
                taking shape<span className="text-[#a9d879]">.</span>
            </h1>
            <p className="mt-[18px] mb-[30px] max-w-[360px] text-[14px] leading-[1.7] text-mute sm:text-[15px]">
                I’m putting the finishing touches on this space. Come back soon to see
                what I’ve been working on.
            </p>

            <div
                className="h-0.5 w-full max-w-[240px] overflow-hidden bg-line"
                aria-hidden="true"
            >
                <span className="block h-full w-[38%] animate-progress-slide bg-[#a9d879] motion-reduce:animate-none"/>
            </div>
            <p className="mt-3 text-[9px] font-semibold tracking-[0.14em] text-mute">
                IN PROGRESS <span className="px-[5px] text-[#a9d879]">·</span> THANKS
                FOR STOPPING BY
            </p>
        </div>
    </main>
);

export default PortfolioLoader;
