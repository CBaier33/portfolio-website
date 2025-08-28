export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <p>Christopher Baier</p>
        <div className="flex justify-center space-x-2">
          <a 
            href="https://github.com/cbaier33" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              textDecoration: "underline"
            }}
            >github</a>
          <a 
            href="https://linkedin.com/in/baier-christopher" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              textDecoration: "underline"
            }}
            >linkedin</a>
          <a 
            href="https://open.spotify.com/artist/3ydIR5JaWzFd5dj9x9ITt9?nd=1&dlsi=67d41ef060d348b4"
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              textDecoration: "underline"
            }}
            >spotify</a>
        </div>
      </main>
    </div>
  );
}
