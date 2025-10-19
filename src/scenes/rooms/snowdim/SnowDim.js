import RoomScene from "../RoomScene";

/* START OF COMPILED CODE */

export default class SnowDim extends RoomScene {
  constructor() {
    super("SnowDim");

    /** @type {Phaser.GameObjects.Image[]} */
    this.sort;


    /* START-USER-CTR-CODE */

    this.roomTriggers = {
      
    };

    /* END-USER-CTR-CODE */
  }

  /** @returns {void} */
  _preload() {
    this.load.pack("snowdim-pack", "assets/media/rooms/snowdim/snowdim-pack.json");
  }

  /** @returns {void} */
  _create() {
    // bg
    const bg = this.add.image(0, 0, "snowdim", "bg");
    bg.setOrigin(0, 0);

    // lists
    const sort = [];

    this.sort = sort;

    this.events.emit("scene-awake");
  }
  create() {
    super.create();
  }

  /* START-USER-CODE */

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */
