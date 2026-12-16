// Temporary sections,i will come back to this, js for the project and contact section to link to it
const Placeholder = ({ id, title, children }) => {
    return (
        <section
            id={id}
            className="flex min-h-[60svh] items-center border-t border-line sm:min-h-[80svh]"
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
                <p className="mt-4 max-w-md text-mute">{children}</p>
            </div>
        </section>
    )
}

export default Placeholder
