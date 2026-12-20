interface IPlayable {
    play(): void;
}

class Song implements IPlayable {
    constructor(private title: string) {}
    public play(): void {
        console.log(`กำลังเล่นเพลง: ${this.title}`);
    }
}

class Podcast implements IPlayable {
    constructor(private title: string) {}
    public play(): void {
        console.log(`กำลังเล่นพอดแคสต์: ${this.title}`);
    }
}

class Video implements IPlayable {
    constructor(private title: string) {}
    public play(): void {
        console.log(`กำลังเล่นวิดีโอ: ${this.title}`);
    }
}

class MediaPlayer {
    private playlist: IPlayable[] = [];

    public add(item: IPlayable): void {
        this.playlist.push(item);
    }

    public playAll(): void {
        console.log("เริ่มเล่นสื่อทั้งหมดใน Playlist");
        for (const item of this.playlist) {
            item.play();
        }
    }
}

const player = new MediaPlayer();
player.add(new Song("เพลงที่ชอบ"));
player.add(new Podcast("พอดแคสต์การเรียนรู้"));
player.add(new Video("วิดีโอสอน TypeScript"));
player.playAll();
