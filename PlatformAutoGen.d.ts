// Auto-generated from Platform runtime introspection. Do not edit.
// Spotify version: 1.3.13.2972
// [WARN] 11 heterogeneous collections exceeded the union limit and are typed as unknown

export interface PlatformAutoGen {
  container: string;
  enableCastConnect: boolean;
  getAccessTokenRenewalCoordinator(): AccessTokenRenewalCoordinator;
  getActionStoreAPI(): ActionStoreAPI;
  getAdManagers(): AdManagers;
  getAgentTimelineAPI(): AgentTimelineAPI;
  getAssistedCurationAPI(): AssistedCurationAPI;
  getAudiobookCappingAPI(): AudiobookCappingAPI;
  getAudioOutputDevicesAPI(): AudioOutputDevicesAPI;
  getAuthorizationAPI(): AuthorizationAPI;
  getAuthorizationPlugin(): AuthorizationPlugin;
  getBuddyFeedAPI(): BuddyFeedAPI;
  getClipboardAPI(): ClipboardAPI;
  getCollectionPlatformAPI(): CollectionPlatformAPI;
  getConnectAPI(): ConnectAPI;
  getConnectDeviceManagementAPI(): ConnectDeviceManagementAPI;
  getConnectDevicesAPI(): ConnectDevicesAPI;
  getConnectDiscoveryAPI(): ConnectDiscoveryAPI;
  getConnectRestrictions(): ConnectRestrictions;
  getConnectRestrictionsAPI(): ConnectRestrictionsAPI;
  getConnectRestrictionStateAPI(): ConnectRestrictionStateAPI;
  getConnectTransferAPI(): ConnectTransferAPI;
  getContextualShuffleAPI(): ContextualShuffleAPI;
  getContributionAPI(): ContributionAPI;
  getControlMessageAPI(): ControlMessageAPI;
  getCosmos(): Cosmos;
  getCurationAPI(): CurationAPI;
  getDataPool(): DataPool;
  getDeepLinkAPI(): DeepLinkAPI;
  getDesktopLogsAPI(): DesktopLogsAPI;
  getEqualizerAPI(): EqualizerAPI;
  getEsperantoTransport(): EsperantoTransport;
  getEventSender(): EventSender;
  getExclusiveModeAPI(): ExclusiveModeAPI;
  getExternalAccessoryAPI(): ExternalAccessoryAPI;
  getFeatureFlags(): FeatureFlags;
  getFeedbackAPI(): FeedbackAPI;
  getFocusMainWindowAPI(): FocusMainWindowAPI;
  getFollowAPI(): FollowAPI;
  getForceVolumeAPI(): ForceVolumeAPI;
  getGraphQLBatchedLoader(): GraphQLBatchedLoader;
  getGraphQLLoader(): GraphQLLoader;
  getHistory(): History;
  getIID_DesktopWatchdog(): IID_DesktopWatchdog;
  getLibraryAPI(): LibraryAPI;
  getLibraryLikedSongsUri(): LibraryLikedSongsUri;
  getLifecycleAPI(): LifecycleAPI;
  getListPlatformAPI(): ListPlatformAPI;
  getLocalFilesAPI(): LocalFilesAPI;
  getLocalStorageAPI(): LocalStorageAPI;
  getMetadataExtensions(): MetadataExtensions;
  getMidiAPI(): MidiAPI;
  getNativeAPI(): NativeAPI;
  getNotesSharingReminderEligibility(): NotesSharingReminderEligibility;
  getOfflineAPI(): OfflineAPI;
  getOSNotificationsAPI(): OSNotificationsAPI;
  getPermissionAPI(): PermissionAPI;
  getPlatformData(): PlatformData;
  getPlayabilityAPI(): PlayabilityAPI;
  getPlaybackAPI(): PlaybackAPI;
  getPlaybackDeviceSource(): PlaybackDeviceSource;
  getPlaybackFiltersAPI(): PlaybackFiltersAPI;
  getPlayerAPI(): PlayerAPI;
  getPlayHistoryAPI(): PlayHistoryAPI;
  getPlaylistAPI(): PlaylistAPI;
  getPlaylistMixingAPI(): PlaylistMixingAPI;
  getPlaylistPermissionsAPI(): PlaylistPermissionsAPI;
  getPlaylistResyncAPI(): PlaylistResyncAPI;
  getPrivateSessionAPI(): PrivateSessionAPI;
  getProductStateAPI(): ProductStateAPI;
  getPromptedPlaylistsAPI(): PromptedPlaylistsAPI;
  getPubSubAPI(): PubSubAPI;
  getRecentlyPlayedAPI(): RecentlyPlayedAPI;
  getRecentsAPI(): RecentsAPI;
  getRegistry(): Registry;
  getRemoteConfigDebugAPI(): RemoteConfigDebugAPI;
  getRemoteConfiguration(): RemoteConfiguration;
  getRemoteConfigurationWithLocalOverrides(): RemoteConfigurationWithLocalOverrides;
  getReportAPI(): ReportAPI;
  getRequestBuilder(): RequestBuilder;
  getResumptionProgressAPI(): ResumptionProgressAPI;
  getRootlistAPI(): RootlistAPI;
  getSandboxSetupAPI(): SandboxSetupAPI;
  getSEOExperiments(): Record<string, unknown>;
  getServiceWorkerMessenger(): Promise<() => unknown>;
  getSession(): Session;
  getSettingsAPI(): SettingsAPI;
  getShowAPI(): ShowAPI;
  getShuffleAPI(): ShuffleAPI;
  getSingAlongAPI(): SingAlongAPI;
  getSmartShuffleEligibilityAPI(): SmartShuffleEligibilityAPI;
  getSocialConnectAPI(): SocialConnectAPI;
  getSocialPromptingAPI(): SocialPromptingAPI;
  getStandalonePlayerCoordinatorAPI(): StandalonePlayerCoordinatorAPI;
  getStudioInstallerAPI(): StudioInstallerAPI;
  getSuperConnectAPI(): SuperConnectAPI;
  getTimeKeeper(): TimeKeeper;
  getTokenProvider(): TokenProvider;
  getTokenProviderDesktop(): TokenProviderDesktop;
  getTranslations(): Record<string, string | TranslationsValue>;
  getTransport(): Transport;
  getUBIAppStateMonitor(): UBIAppStateMonitor;
  getUBILogger(): UBILogger;
  getUBIPageManager(): UBIPageManager;
  getUpdateAPI(): UpdateAPI;
  getUrlDispenserServiceClient(): UrlDispenserServiceClient;
  getUserAPI(): UserAPI;
  getUserCommentsAPI(): UserCommentsAPI;
  getVideoAPI(): VideoAPI;
  getVideoContainerManager(): VideoContainerManager;
  getYourLibraryTagsAPI(): YourLibraryTagsAPI;
  getZoomAPI(): ZoomAPI;
  initialProductState: Record<string, string>;
  initialUser: InitialUser;
  isDeveloperMode: boolean;
  logout(): Promise<unknown>;
  operatingSystem: string;
  username: string;
  version: string;
}

export interface AccessTokenRenewalCoordinator {
  explicitTokenClearListeners: Set<() => unknown>;
  notifyExplicitTokenClear(): unknown;
  options: AccessTokenRenewalCoordinatorOptions;
  renew(): unknown;
  renewalRunner: AccessTokenRenewalCoordinatorRenewalRunner;
  reportErrorSafely(arg0: unknown): unknown;
  reportMetricSafely(arg0: unknown): unknown;
  subscribeToExplicitTokenClear(arg0: unknown): unknown;
}

export interface ActionStoreAPI {
  cleanActions(): unknown;
  storeAction(): unknown;
  triggerActions(): unknown;
}

export interface AdManagers {
  adOpportunityLogger: AdManagersAdOpportunityLogger;
  adStateReporter: AdManagersAdStateReporter;
  audio: AdManagersAudio;
  config: AdManagersConfig;
  embeddedAd: AdManagersEmbeddedAd;
  embeddedPlaylist: AdManagersEmbeddedPlaylist;
  home: AdManagersHome;
  inStreamApi: AdManagersAudioInStreamApi;
  leaderboard: AdManagersLeaderboard;
  survey: AdManagersSurvey;
  vto: AdManagersVto;
}

export interface AgentTimelineAPI {
  abort(arg0: unknown): Promise<unknown>;
  applyLiveEvent(arg0: unknown, arg1: unknown): unknown;
  applyWorkspaceSnapshot(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  approveSkillInstall(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  cachedEntries: Map<unknown, unknown>;
  cacheGeneration: number;
  cancelPendingUpdateEmit(): unknown;
  connectEventSource(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  emitPendingUpdates(): unknown;
  events: AgentTimelineAPIEvents;
  fetchTimelinePage(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getCapabilities(): AgentTimelineAPICapabilities;
  getEvents(): AgentTimelineAPIEvents;
  getTimeline(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getWorkspaceSnapshot(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  isLiveConnectionCurrent(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  lastSeqMap: Map<unknown, unknown>;
  lastUpdateEmitAt: number;
  liveConnectionGeneration: number;
  liveParams: null;
  liveSource: null;
  nextCursorMap: Map<unknown, unknown>;
  pendingUpdateHierarchies: Map<unknown, unknown>;
  reconcileTurnStatus(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  reconnectAttempt: number;
  reconnectTimer: null;
  reset(): unknown;
  resolvePermission(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  scheduleReconnect(): unknown;
  scheduleUpdateEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeLive(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  syncTurnStatus(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  turnActiveMap: Map<unknown, unknown>;
  unsubscribeLive(): unknown;
  updateEmitTimer: null;
  workspaceSnapshots: Map<unknown, unknown>;
}

export interface AssistedCurationAPI {
  _getAudiobookRecommendations(arg0: unknown): Promise<unknown>;
  _getEpisodeRecommendations(arg0: unknown): Promise<unknown>;
  _getLikedSongsTracks(arg0: unknown): Promise<unknown>;
  _getPlaylistRecommendations(arg0: unknown): Promise<unknown>;
  _handlers: AssistedCurationAPIHandlers;
  _libraryAPI: LibraryAPI;
  _loader(arg0: unknown, arg1: unknown): Promise<unknown>;
  _playlistAPI: PlaylistAPI;
  _recentlyPlayedClient: AssistedCurationAPIRecentlyPlayedClient;
  getProviderCapabilities(arg0: unknown): unknown;
  getRecentlyPlayedTracks(arg0: unknown): Promise<unknown>;
  getRecommendations(arg0: unknown, arg1: unknown): Promise<unknown>;
  getSearchAlbumContent(arg0: unknown): Promise<unknown>;
  getSearchArtistContent(arg0: unknown): Promise<unknown>;
  search(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface AudiobookCappingAPI {
  _events: AudiobookCappingAPIEvents;
  _fetcher: AudiobookCappingAPIFetcher;
  _status: null;
  getCappingStatus(): Promise<AudiobookCappingAPICappingStatus>;
  getEvents(): AudiobookCappingAPIEvents;
  onUpdateCapping(arg0: unknown): unknown;
}

export interface AudioOutputDevicesAPI {
  _audioObserver: AudioOutputDevicesAPIAudioObserver;
  _events: AudioOutputDevicesAPIEvents;
  devices: Array<AudioOutputDevicesAPIDevicesItem>;
  getDefaultDevice(): AudioOutputDevicesAPIDevicesItem;
  getDevices(): Array<AudioOutputDevicesAPIDevicesItem>;
  getEvents(): AudioOutputDevicesAPIEvents;
}

export interface AuthorizationAPI {
  _authorizationPlugin: AuthorizationPlugin;
  _cosmos: Cosmos;
  _events: AuthorizationAPIEvents;
  _state: AuthorizationAPIState;
  _tokenProvider: TokenProviderDesktop;
  getCapabilities(): AuthorizationAPICapabilities;
  getEvents(): AuthorizationAPIEvents;
  getSessionTransferURL(arg0: unknown): Promise<unknown>;
  getState(): AuthorizationAPIState;
  onAuthenticationFailed(arg0: unknown, arg1: unknown): unknown;
  onTokenChanged(arg0: unknown): unknown;
  tryAuthorize(): unknown;
}

export interface AuthorizationPlugin {
  _authAttempts: number;
  _authCounter: AuthorizationPluginAuthCounter;
  _authTimeoutId: null;
  _onAuthenticationFailed: Array<(arg0: unknown, arg1: unknown) => unknown>;
  _transport: Transport;
  addOnAuthenticationFailed(arg0: unknown): unknown;
  attach(arg0: unknown, arg1: unknown): unknown;
  detach(arg0: unknown, arg1: unknown): unknown;
  name: string;
  onAuthenticated(): unknown;
  onAuthenticationFailed(): unknown;
  onBeforeProcessRequest(arg0: unknown): unknown;
  onBeforeSendRequest(arg0: unknown): unknown;
  onConnected(): unknown;
  onDisconnected(): unknown;
  tryAuthenticate(): unknown;
}

export interface BuddyFeedAPI {
  batchAPI: BuddyFeedAPIBatchAPI;
  fetchFriendActivity(arg0: unknown): Promise<unknown>;
  fetchFriendActivityByUsername(arg0: unknown): Promise<unknown>;
  fetchFriendActivityWithSubscriptions(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  getCapabilities(): PlayHistoryAPICapabilities;
  presence2: BuddyFeedAPIPresence2;
  presenceView: BuddyFeedAPIPresenceView;
  subscribeToBuddyActivity(arg0: unknown, arg1: unknown): unknown;
}

export interface ClipboardAPI {
  _cosmos: Cosmos;
  copy(arg0: unknown): Promise<unknown>;
  paste(): Promise<unknown>;
}

export interface CollectionPlatformAPI {
  _service: CollectionPlatformAPIService;
  add(arg0: unknown, arg1: unknown): Promise<unknown>;
  cacheBySet: CollectionPlatformAPICacheBySet;
  contains(arg0: unknown, arg1: unknown): Promise<unknown>;
  containsSync(arg0: unknown, arg1: unknown): unknown;
  events: CollectionPlatformAPIEvents;
  get(arg0: unknown): Promise<unknown>;
  getEvents(): CollectionPlatformAPIEvents;
  remove(arg0: unknown, arg1: unknown): Promise<unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscribeContains(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ConnectAPI {
  connectServiceClient: ConnectAPIConnectServiceClient;
  createLoggingParams(arg0: unknown): unknown;
  deviceManagement: ConnectAPIDeviceManagement;
  events: ConnectAPIEvents;
  getCapabilities(): ConnectAPICapabilities;
  getEvents(): ConnectAPIEvents;
  getState(): ConnectAPIState;
  initiateLocalDiscovery(): Promise<unknown>;
  logout(arg0: unknown): Promise<unknown>;
  state: ConnectAPIState;
  transferPlayback(arg0: unknown, arg1: unknown): Promise<unknown>;
  updateListOfDevices(): Promise<unknown>;
}

export interface ConnectDeviceManagementAPI {
  checkDeviceId(arg0: unknown): unknown;
  connectServiceClient: ConnectDeviceManagementAPIConnectServiceClient;
  logout(arg0: unknown): Promise<unknown>;
  mapIncarnationToLoginType(arg0: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ConnectDevicesAPI {
  connectRestrictor: ConnectDevicesAPIConnectRestrictor;
  events: ConnectDevicesAPIEvents;
  getActiveDevice(): ConnectAPIStateActiveDevice;
  getConnectState(): ConnectDevicesAPIConnectState;
  getDevices(): Array<ConnectAPIStateActiveDevice>;
  getEvents(): ConnectDevicesAPIEvents;
  state: ConnectDevicesAPIConnectState;
}

export interface ConnectDiscoveryAPI {
  connectServiceClient: ConnectDiscoveryAPIConnectServiceClient;
  startActiveDiscovery(): Promise<unknown>;
}

export interface ConnectRestrictions {
  getRestrictionState(): ConnectRestrictionsRestrictionState;
  localStorageAPI: LocalStorageAPI;
  restrict(arg0: unknown): unknown;
}

export type ConnectRestrictionsAPI = ConnectRestrictions;

export type ConnectRestrictionStateAPI = ConnectRestrictions;

export interface ConnectTransferAPI {
  connectServiceClient: ConnectTransferAPIConnectServiceClient;
  createLoggingParams(arg0: unknown): unknown;
  pullToLocalDevice(arg0: unknown, arg1: unknown): Promise<unknown>;
  transferPlayback(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ContextualShuffleAPI {
  _events: ContextualShuffleAPIEvents;
  _isCentralisedSmartShuffleToggleRCFlagEnabled: boolean;
  _isSmartShuffleSettingEnabled: boolean;
  _playbackSettingsClient: ContextualShuffleAPIPlaybackSettingsClient;
  _pubSubAPI: PubSubAPI;
  getContextualShuffleMode(arg0: unknown): Promise<unknown>;
  getEvents(): ContextualShuffleAPIEvents;
  getIsSmartShuffleSettingEnabled(): boolean;
  setContextualShuffleMode(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ContributionAPI {
  _client: ContributionAPIClient;
  _events: ContributionAPIEvents;
  createContributions(arg0: unknown): Promise<unknown>;
  deleteContributions(arg0: unknown): Promise<unknown>;
  getCapabilities(arg0: unknown, arg1: unknown): Promise<unknown>;
  getContributions(arg0: unknown, arg1: unknown): Promise<unknown>;
  getEvents(): ContributionAPIEvents;
  updateContributions(arg0: unknown): Promise<unknown>;
}

export interface ControlMessageAPI {
  _cosmos: Cosmos;
  _deepLinkSubscription: ControlMessageAPIDeepLinkSubscription;
  _lifecycleClient: ControlMessageAPILifecycleClient;
  _navigationClient: ControlMessageAPINavigationClient;
  _navigationController: null;
  _navigationSubscription: ControlMessageAPINavigationSubscription;
  _registry: Registry;
  _updateUiClient: ControlMessageAPIUpdateUiClient;
  disableMenuItem(arg0: unknown): Promise<unknown>;
  enableMenuItem(arg0: unknown): Promise<unknown>;
  getEvents(): ControlMessageAPIEvents;
  notifyViewLoaded(arg0: unknown): Promise<unknown>;
  setTitlebarHeight(arg0: unknown): Promise<unknown>;
}

export interface Cosmos {
  del(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  get(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  head(arg0: unknown, arg1: unknown): unknown;
  patch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  post(arg0: unknown): unknown;
  postSub(arg0: unknown): unknown;
  put(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  request(arg0: unknown, arg1: unknown): unknown;
  requestFactory(): unknown;
  resolve(arg0: unknown, arg1: unknown): Promise<unknown>;
  resolver: CosmosResolver;
  sub(arg0: unknown, arg1: unknown): unknown;
}

export interface CurationAPI {
  _enableTentpoleCuration: boolean;
  _libraryAPI: LibraryAPI;
  _metadataExtensionsAPI: MetadataExtensions;
  _playlistAPI: PlaylistAPI;
  _resolveDefaultCurationContextUri(arg0: unknown): Promise<unknown>;
  _resolveDefaultViaTrait(arg0: unknown): Promise<unknown>;
  _your_library: CurationAPIYourLibrary;
  cache: CurationAPICache;
  curateDefault(arg0: unknown, arg1: unknown): Promise<unknown>;
  curateItems(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  curateItemsInContext(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  events: CurationAPIEvents;
  getAvailableSortOrders(): Array<CurationAPIAvailableSortOrdersItem>;
  getCapabilities(): CurationAPICapabilities;
  getCurationContexts(arg0: unknown): Promise<unknown>;
  getEvents(): CurationAPIEvents;
  isCurated(): Promise<Array<unknown>>;
  isCuratedSync(arg0: unknown): unknown;
}

export interface DataPool {
  applyOptimisticUpdate(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  events: DataPoolEvents;
  getTable(arg0: unknown): unknown;
  registerTable(arg0: unknown, arg1: unknown): unknown;
  subscribeToEvents(arg0: unknown): unknown;
  tables: Map<
    string,
    | DataPoolTablesValue
    | DataPoolTablesValue10
    | DataPoolTablesValue11
    | DataPoolTablesValue12
    | DataPoolTablesValue13
    | DataPoolTablesValue14
    | DataPoolTablesValue15
    | DataPoolTablesValue16
    | DataPoolTablesValue17
    | DataPoolTablesValue18
    | DataPoolTablesValue19
    | DataPoolTablesValue2
    | DataPoolTablesValue20
    | DataPoolTablesValue21
    | DataPoolTablesValue22
    | DataPoolTablesValue23
    | DataPoolTablesValue24
    | DataPoolTablesValue25
    | DataPoolTablesValue26
    | DataPoolTablesValue27
    | DataPoolTablesValue28
    | DataPoolTablesValue29
    | DataPoolTablesValue3
    | DataPoolTablesValue30
    | DataPoolTablesValue31
    | DataPoolTablesValue32
    | DataPoolTablesValue33
    | DataPoolTablesValue34
    | DataPoolTablesValue35
    | DataPoolTablesValue36
    | DataPoolTablesValue37
    | DataPoolTablesValue38
    | DataPoolTablesValue39
    | DataPoolTablesValue4
    | DataPoolTablesValue40
    | DataPoolTablesValue41
    | DataPoolTablesValue5
    | DataPoolTablesValue6
    | DataPoolTablesValue7
    | DataPoolTablesValue8
    | DataPoolTablesValue9
  >;
}

export interface DeepLinkAPI {
  _eventSender: EventSender;
  _tracker: DeepLinkAPITracker;
  onDeepLinkOpen(arg0: unknown): unknown;
}

export interface DesktopLogsAPI {
  _service: DesktopLogsAPIService;
  createStudioDebugLogsArchive(arg0: unknown): Promise<unknown>;
  getLogFolder(): Promise<unknown>;
  openFolder(arg0: unknown): Promise<unknown>;
}

export interface EqualizerAPI {
  filters: Array<LocalStorageAPIItemsValueFiltersItem>;
  getActivePreset(): LocalStorageAPIItemsValue;
  getFilters(): Promise<Array<LocalStorageAPIItemsValueFiltersItem>>;
  isSupported(): boolean;
  localStorageAPI: LocalStorageAPI;
  prefs: EqualizerAPIPrefs;
  publishPreset(arg0: unknown): unknown;
  setActivePreset(arg0: unknown): unknown;
  setEnabledState(arg0: unknown): unknown;
  setFilterGain(arg0: unknown, arg1: unknown): Promise<unknown>;
  subscribeToEnabledState(arg0: unknown): unknown;
  subscribeToPresetChange(arg0: unknown): unknown;
}

export interface EsperantoTransport {
  _emitTrafficEvent(arg0: unknown): unknown;
  _isTrafficDebugEnabled: boolean;
  _onCancel(): unknown;
  _onSend(): unknown;
  _trafficSubscribers: Set<unknown>;
  call(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  callSingle(arg0: unknown): Promise<unknown>;
  callStream(arg0: unknown, arg1: unknown): unknown;
  subscribeToTraffic(arg0: unknown): unknown;
}

export interface EventSender {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  buildEvent(arg0: unknown, arg1: unknown): unknown;
  commitAndUploadESStats(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  destroy(): unknown;
  droppedEventsTracker: EventSenderDroppedEventsTracker;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  environmentConfig: EventSenderEnvironmentConfig;
  essLastSent: EventSenderEssLastSent;
  eventsManager: EventSenderEventsManager;
  finalFlush(): unknown;
  flush(): unknown;
  fullESS2NALastSent: EventSenderFullESS2NALastSent;
  getEvents(arg0: unknown): unknown;
  getOwner(): string;
  getSpecificContext(arg0: unknown): unknown;
  getStorageId(): string;
  getStorageType(): string;
  getVersion(): string;
  hasContext(): boolean;
  initializeContexts(arg0: unknown): unknown;
  initSendingEvents(): unknown;
  installationId: string;
  instanceContexts: EventSenderInstanceContexts;
  internalErrorTracker: EventSenderInternalErrorTracker;
  isUsingESS2NAOptimization(): boolean;
  lastFlush(): Promise<unknown>;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onBeforeDisconnect(): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  onSuccessfullySentESStats(arg0: unknown): unknown;
  previousESS2NA?: unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  send(arg0: unknown, arg1: unknown): unknown;
  sendESIENAEvent(arg0: unknown): Promise<unknown>;
  sendESS2NAWithOptimization(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  sendESStats(): unknown;
  sendEvents(arg0: unknown): Promise<unknown>;
  sendEventsInterval: number;
  sendToGabito(arg0: unknown, arg1: unknown): unknown;
  sequenceIdProvider: EventSenderSequenceIdProvider;
  sequenceNumberProvider: EventSenderSequenceNumberProvider;
  setupInstallationId(): unknown;
  statsProvider: EventSenderStatsProvider;
  storageManager: EventSenderDroppedEventsTrackerStorageManager;
  storeEvent(arg0: unknown, arg1: unknown): unknown;
  transport: Transport;
  uploaders: EventSenderUploaders;
  uploadingInProgress: boolean;
  useOptimizedESS2NA: boolean;
  validateEventData(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ExclusiveModeAPI {
  audioDevices(): unknown;
  audioOutputDeviceEvents: AudioOutputDevicesAPIEvents;
  deviceList: Array<ExclusiveModeAPIDeviceListItem>;
  events: ExclusiveModeAPIEvents;
  exclusiveModeEnabled(): unknown;
  exclusiveModeService: ExclusiveModeAPIExclusiveModeService;
  fetchDeviceList(): Promise<unknown>;
  getEvents(): ExclusiveModeAPIEvents;
  getExclusiveModeEnabled(): Promise<boolean>;
  getPersistedExclusiveModeForDevice(arg0: unknown): unknown;
  getSelectedAudioOutputDevice(): Promise<unknown>;
  getStorageKeyForDevice(arg0: unknown): unknown;
  handleDeviceChange(): Promise<unknown>;
  hasDeviceListChanged(arg0: unknown, arg1: unknown): unknown;
  intendedAudioDevice(): unknown;
  intendedDevice?: unknown;
  localStorageAPI: LocalStorageAPI;
  normalizeDeviceId(arg0: unknown): unknown;
  restoreExclusiveModeForDevice(arg0: unknown): Promise<unknown>;
  selectedAudioDevice(): unknown;
  selectedDevice?: unknown;
  setExclusiveModeEnabled(arg0: unknown): Promise<unknown>;
  setPersistedExclusiveModeForDevice(arg0: unknown, arg1: unknown): unknown;
  setSelectedAudioOutputDevice(arg0: unknown, arg1: unknown): Promise<unknown>;
  updateDeviceList(): Promise<unknown>;
  updateSelectedDevice(arg0: unknown): unknown;
}

export interface ExternalAccessoryAPI {
  _builder: RequestBuilder;
  _cache: ExternalAccessoryAPICache;
  lookup(arg0: unknown): Promise<unknown>;
  sendLookupRequest(arg0: unknown): Promise<unknown>;
}

export interface FeedbackAPI {
  _client: FeedbackAPIClient;
  _events: FeedbackAPIEvents;
  _subscribeContextualBans(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addContextTrackBan(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getCapabilities(): FeedbackAPICapabilities;
  getEvents(): FeedbackAPIEvents;
  removeContextTrackBan(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface FocusMainWindowAPI {
  _windowStateClient: FocusMainWindowAPIWindowStateClient;
  canFocusMainWindow(): boolean;
  focusMainWindow(): unknown;
}

export interface FollowAPI {
  _cache: FollowAPICache;
  _events: FollowAPIEvents;
  _loader(arg0: unknown, arg1: unknown): Promise<unknown>;
  _validateURIs(arg0: unknown): unknown;
  executeOperation(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  followUsers(arg0: unknown): Promise<unknown>;
  getEvents(): FollowAPIEvents;
  isFollowing(arg0: unknown): Promise<unknown>;
  unfollowUsers(arg0: unknown): Promise<unknown>;
}

export interface ForceVolumeAPI {
  awaitingFullVolume: boolean;
  currentDeviceId?: unknown;
  disable(): Promise<unknown>;
  enable(): Promise<unknown>;
  events: ForceVolumeAPIEvents;
  exclusiveModeAPI: ExclusiveModeAPI;
  expectFullVolume(): unknown;
  forceVolumeEnabled: boolean;
  fullVolumeRequests: number;
  getEvents(): ForceVolumeAPIEvents;
  getPersistedState(arg0: unknown): unknown;
  getStorageKey(arg0: unknown): unknown;
  handleDeviceChange(arg0: unknown): unknown;
  isEnabled(): boolean;
  lastReportedVolume: number;
  localStorageAPI: LocalStorageAPI;
  onVolumeChange(arg0: unknown): unknown;
  persistState(arg0: unknown, arg1: unknown): unknown;
  playbackAPI: PlaybackAPI;
  setCoreForceVolume(arg0: unknown): unknown;
  toggle(): Promise<unknown>;
}

export type GraphQLBatchedLoader = (
  arg0: unknown,
  arg1: unknown,
  arg2: unknown,
  arg3: unknown
) => Promise<unknown>;

export type GraphQLLoader = (arg0: unknown, arg1: unknown) => Promise<unknown>;

export interface History {
  action: string;
  block(): unknown;
  canGo(arg0: unknown): unknown;
  createHref(arg0: unknown): unknown;
  entries: Array<HistoryEntriesItem>;
  go(arg0: unknown): unknown;
  goBack(): unknown;
  goForward(): unknown;
  index: number;
  length: number;
  listen(arg0: unknown): unknown;
  location: HistoryEntriesItem;
  push(arg0: unknown, arg1: unknown): unknown;
  replace(arg0: unknown, arg1: unknown): unknown;
}

export interface IID_DesktopWatchdog {
  _url: string;
  pingWatchdog(): Promise<unknown>;
  scheduleNextPing(): unknown;
  subscribeToWatchdog(): unknown;
  subscription: IIDDesktopWatchdogSubscription;
  subscriptionId: null;
  watchdogClient: IIDDesktopWatchdogWatchdogClient;
}

export interface LibraryAPI {
  _builder: RequestBuilder;
  _cache: Map<string, boolean>;
  _collection: LibraryAPICollection;
  _currentUsername: string;
  _events: LibraryAPIEvents;
  _isAuthorsEnabled: boolean;
  _isConcertCampaignsInYourLibraryEnabled: boolean;
  _isCoursesEnabled: boolean;
  _isCustomFilterOrderEnabled: boolean;
  _isExtendedFiltersEnabled: boolean;
  _isRecentlyUpdatedPlaylistsSortEnabled: boolean;
  _isRecentsSortOrderEnabled: boolean;
  _isVenuesInYourLibraryEnabled: boolean;
  _likedSongsUri: string;
  _playlistDataClient: LibraryAPIEventsPlaylist;
  _playlistServiceClient: LibraryAPIPlaylistServiceClient;
  _your_library: LibraryAPIEventsYourLibrary;
  add(arg0: unknown): Promise<unknown>;
  contains(): Promise<unknown>;
  containsSync(arg0: unknown): unknown;
  getArtistView(arg0: unknown): Promise<unknown>;
  getCapabilities(): LibraryAPICapabilities;
  getContents(arg0: unknown): Promise<unknown>;
  getContentsPrimaryFilterId(arg0: unknown): unknown;
  getCustomSortOrderId(): string;
  getEvents(): LibraryAPIEvents;
  getFilterLabel(arg0: unknown): unknown;
  getIsPinned(): Promise<Array<unknown>>;
  getRecentsSortOrderId(): string;
  getSortOrderLabel(arg0: unknown): unknown;
  getStaticallyKnownFilters(): LibraryAPIStaticallyKnownFilters;
  getTracks(): Promise<LibraryAPITracks>;
  getTracksFilterTags(): Promise<Array<unknown>>;
  markAsPlayed(arg0: unknown): Promise<unknown>;
  markAsUnPlayed(arg0: unknown): Promise<unknown>;
  pin(arg0: unknown, arg1: unknown): Promise<unknown>;
  remove(arg0: unknown): Promise<unknown>;
  unpin(arg0: unknown): Promise<unknown>;
}

export type LibraryLikedSongsUri = string;

export interface LifecycleAPI {
  _client: LifecycleAPIClient;
  _transport: EsperantoTransport;
  getShellSwitchState(): Promise<LifecycleAPIShellSwitchState>;
  restart(): Promise<unknown>;
  shutdown(): Promise<unknown>;
  switchShell(arg0: unknown): unknown;
}

export interface ListPlatformAPI {
  _listPlatformFetchAPI: ListPlatformAPIListPlatformFetchAPI;
  _listPlatformMutationAPI: ListPlatformAPIListPlatformMutationAPI;
  _playabilityAPI: PlayabilityAPI;
  _playlistAPI: PlaylistAPI;
  _playlistDataClient: ListPlatformAPIListPlatformFetchAPIPlaylistDataClient;
  add(): Promise<unknown>;
  emitItemSignals(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  emitSignals(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  find(): Promise<unknown>;
  getCapabilities(): ListPlatformAPICapabilities;
  getEvents(): unknown;
  getList(): Promise<unknown>;
  getListContents(): Promise<unknown>;
  move(): Promise<unknown>;
  onListUpdate(): unknown;
  remove(): Promise<unknown>;
  removeAll(): Promise<unknown>;
  requestLenses(arg0: unknown, arg1: unknown): Promise<unknown>;
  subscribeList(): unknown;
}

export interface LocalFilesAPI {
  _actualIsEnabled: boolean;
  _clearTrackUpdateTimers(): unknown;
  _client: LocalFilesAPIClient;
  _cosmos: Cosmos;
  _disableSources(): Promise<unknown>;
  _emitTrackUpdate(): unknown;
  _emitUpdate(): unknown;
  _enabledChangeVersion: number;
  _enableSources(): Promise<unknown>;
  _events: LocalFilesAPIEvents;
  _flushPendingTrackUpdate(): unknown;
  _getRememberedSources(arg0: unknown): unknown;
  _hasPendingEnabledChange: boolean;
  _hasPendingTrackUpdate: boolean;
  _isEnabled: boolean;
  _isEnabledCallbacks: Set<unknown>;
  _isTrackUpdateDebouncing: boolean;
  _localStorageAPI: LocalStorageAPI;
  _migrateLegacyIsEnabled(): unknown;
  _queueSourceChange(arg0: unknown): unknown;
  _rememberSources(arg0: unknown, arg1: unknown): unknown;
  _resetTrackUpdateDebounceTimeout(): unknown;
  _saveLocalListConfig(arg0: unknown, arg1: unknown): unknown;
  _setDefaultSourcesEnabled(arg0: unknown, arg1: unknown): Promise<unknown>;
  _setIsEnabledState(arg0: unknown): unknown;
  _sourceChanges: Promise<unknown>;
  _subscribeToSourcesUpdates(): unknown;
  _subscribeToTracksUpdates(): unknown;
  _totalLength: number;
  _trackUpdateDebounceTimeout: null;
  _trackUpdateMaxWaitTimeout: null;
  addFolder(arg0: unknown): Promise<unknown>;
  browseForFolder(): Promise<unknown>;
  getCapabilities(): LocalFilesAPICapabilities;
  getEvents(): LocalFilesAPIEvents;
  getIsEnabled(): boolean;
  getSources(): Promise<LocalFilesAPISources>;
  getTracks(arg0: unknown, arg1: unknown): Promise<unknown>;
  getTracksByUri(arg0: unknown): Promise<unknown>;
  mutateDefaultSource(arg0: unknown): Promise<unknown>;
  removeFolder(arg0: unknown): Promise<unknown>;
  setIsEnabled(arg0: unknown): unknown;
  subscribeIsEnabled(arg0: unknown): unknown;
}

export interface LocalStorageAPI {
  _events: LocalStorageAPIEvents;
  auto_cleanup: boolean;
  clearItem(arg0: unknown): unknown;
  createNamespacedKey(arg0: unknown): unknown;
  getEvents(): LocalStorageAPIEvents;
  getItem(arg0: unknown): unknown;
  items: Record<
    string,
    | Array<unknown>
    | boolean
    | LocalStorageAPIItemsValue
    | LocalStorageAPIItemsValue2
    | null
    | number
    | Record<string, Array<string> | Array<unknown>>
    | Record<string, boolean | string>
    | Record<string, unknown>
    | string
  >;
  listenToStorageEvents(): unknown;
  max_retries: number;
  namespace: string;
  parseLocalStorageValue(arg0: unknown, arg1: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  setItemInternal(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  toggleItemsTypeAndCleanup(): unknown;
}

export interface MetadataExtensions {
  _events: MetadataExtensionsEvents;
  _metadataServiceClient: MetadataExtensionsMetadataServiceClient;
  _pubSubClient: MetadataExtensionsPubSubClient;
  batchFetcher: MetadataExtensionsBatchFetcher;
  expire(): Promise<unknown>;
  fetch(): Promise<unknown>;
  fetchBatched(arg0: unknown, arg1: unknown): Promise<unknown>;
  getEvents(): MetadataExtensionsEvents;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface MidiAPI {
  _connections: Map<unknown, unknown>;
  _findMatchingOutput(arg0: unknown): unknown;
  _handleStateChange(): unknown;
  _matchProfile(arg0: unknown): unknown;
  _midiAccess: null;
  _profiles: Array<unknown>;
  _requestMIDIAccessFn(): unknown;
  _scanForDevices(): unknown;
  connect(): Promise<unknown>;
  disconnect(): unknown;
  getConnectedDevices(): Array<unknown>;
  onDeviceConnected: null;
  onDeviceDisconnected: null;
  registerDeviceProfile(arg0: unknown): unknown;
}

export interface NativeAPI {
  _updateUiClient: NativeAPIUpdateUiClient;
  setWindowButtonsVisibility(arg0: unknown): Promise<unknown>;
}

export interface NotesSharingReminderEligibility {
  contributionAPI: ContributionAPI;
  entries: Map<unknown, unknown>;
  fetchVisibleNoteByCurrentUser(arg0: unknown, arg1: unknown): Promise<unknown>;
  generation: number;
  hasVisibleNoteByCurrentUser(arg0: unknown, arg1: unknown): Promise<unknown>;
  pending: Map<unknown, unknown>;
}

export interface OfflineAPI {
  _cache: Map<string, string>;
  _canDownload(arg0: unknown): unknown;
  _events: OfflineAPIEvents;
  _offline: OfflineAPIEventsOffline;
  _productState: OfflineAPIEventsProductState;
  _storage: OfflineAPIStorage;
  _username: string;
  _yourLibrary: OfflineAPIYourLibrary;
  addDownload(arg0: unknown, arg1: unknown): Promise<unknown>;
  getAvailabilitySync(arg0: unknown): unknown;
  getCapabilities(): OfflineAPICapabilities;
  getContextForDevices(arg0: unknown): Promise<unknown>;
  getDownloads(): Promise<Array<unknown>>;
  getEvents(): OfflineAPIEvents;
  getStatistics(): Promise<OfflineAPIStatistics>;
  removeAllDownloads(): Promise<unknown>;
  removeCache(): Promise<unknown>;
  removeDownload(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface OSNotificationsAPI {
  _client: OSNotificationsAPIClient;
  getAvailability(): Promise<number>;
  openNotificationsSetting(): unknown;
  showToast(arg0: unknown, arg1: unknown): unknown;
}

export interface PermissionAPI {
  activateRoutine(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  cancelRoutineSetup(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  clearRetainedKey(arg0: unknown): unknown;
  commitRoutineRevocation(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  connection?: unknown;
  deleteRoutineLifecycle(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  editRoutine(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown;
  fetchGateway(arg0: unknown, arg1: unknown): Promise<unknown>;
  fetchLifecycleJson(arg0: unknown): Promise<unknown>;
  forConnection(arg0: unknown): unknown;
  getCurrentRequest(arg0: unknown): Promise<unknown>;
  getGlobal(arg0: unknown, arg1: unknown): Promise<unknown>;
  getGlobalMainChat(arg0: unknown): unknown;
  getGlobalRoutines(arg0: unknown): unknown;
  getProtocolCapabilities(arg0: unknown): Promise<unknown>;
  getRoutineEffectivePermissions(arg0: unknown, arg1: unknown): Promise<unknown>;
  getRoutineLifecycle(arg0: unknown, arg1: unknown): Promise<unknown>;
  getRoutineRecovery(arg0: unknown, arg1: unknown): Promise<unknown>;
  getRoutineSetupEvidence(arg0: unknown, arg1: unknown): Promise<unknown>;
  getRuntimeCapabilities(arg0: unknown): Promise<unknown>;
  idempotencyKeyFor(arg0: unknown): unknown;
  lifecycleMutate(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  listRoutineLifecycle(arg0: unknown): Promise<unknown>;
  pauseRoutine(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  previewRoutineRevocation(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  rerunRoutineSetup(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  resolveRequest(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  resumeRoutine(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  retainedKeys: Map<unknown, unknown>;
  runRoutineSetup(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  selectRoutineEvidence(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): unknown;
  setMainChatPreference(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setPreference(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  setRoutineOverride(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): unknown;
  setRoutinesPreference(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
}

export interface PlayabilityAPI {
  _cache: PlayabilityAPICache;
  _collectionClient: PlayabilityAPICollectionClient;
  getCachedPlayability(arg0: unknown): unknown;
  setCachedPlayability(arg0: unknown): unknown;
  subscribeToPlayability(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaybackAPI {
  __volume: number;
  _connectServiceClient: PlaybackAPIConnectServiceClient;
  _events: PlaybackAPIEvents;
  _info: PlaybackAPIInfo;
  _isAvailable: boolean;
  _isLocal: boolean;
  _isPlaying: boolean;
  _isVolumeAdjustable: boolean;
  _muteHelper: PlaybackAPIMuteHelper;
  _playbackService: PlaybackAPIPlaybackService;
  _storageService: PlaybackAPIStorageService;
  readonly _volume: number;
  emitVolume(): unknown;
  getCapabilities(): PlaybackAPICapabilities;
  getEvents(): PlaybackAPIEvents;
  getFiles(arg0: unknown): Promise<unknown>;
  getMuteHelper(): PlaybackAPIMuteHelper;
  getPlaybackInfo(): Promise<PlaybackAPIInfo>;
  getVolume(): Promise<number>;
  getVolumeInternal(): number;
  lowerVolume(): Promise<unknown>;
  raiseVolume(): Promise<unknown>;
  setVolume(arg0: unknown): Promise<unknown>;
}

export interface PlaybackDeviceSource {
  connectService: PlaybackDeviceSourceConnectService;
  currentIdentifiers: PlaybackDeviceSourceCurrentIdentifiers;
  ensureInitialized(): unknown;
  getIdentifiers(): Promise<PlaybackDeviceSourceCurrentIdentifiers>;
  handleConnectState(arg0: unknown, arg1: unknown): unknown;
  initConnectSubscription(): Promise<unknown>;
  initializationPromise: Promise<PlaybackDeviceSourceCurrentIdentifiers>;
  notifySubscriber(arg0: unknown): unknown;
  publishIdentifiers(arg0: unknown): unknown;
  subscribe(arg0: unknown): unknown;
  subscribers: Set<PlaybackDeviceSourceSubscribersItem>;
}

export interface PlaybackFiltersAPI {
  disableNormalizationOverride(): unknown;
  getDevices(): Promise<Array<unknown>>;
  getFiltersEvents(): null;
  getFilterState(): Promise<null>;
  getSavedDevices(): Array<unknown>;
  isAvailable(): boolean;
  isNormalizationOverridden(): boolean;
  removeCurrentDevice(): unknown;
  setCurrentDevice(): Promise<unknown>;
}

export interface PlayerAPI {
  _contextPlayer: PlayerAPIContextPlayer;
  _contextualShuffle: ContextualShuffleAPI;
  _defaultFeatureVersion: string;
  _events: PlayerAPIEvents;
  _isMultiPageContextPlaybackEnabled: boolean;
  _isSleepTimerEnabled: boolean;
  _likedSongsUri: string;
  _playlistPlayServiceClient: PlayerAPIPlaylistPlayServiceClient;
  _playlistResyncerAPI: PlaylistResyncAPI;
  _queue: PlayerAPIQueue;
  _sleepTimerCore: PlayerAPISleepTimerCore;
  _state: PlayerAPIState;
  addToQueue(arg0: unknown, arg1: unknown): Promise<unknown>;
  canPlayEncryptedContent(): Promise<boolean>;
  canSendSignal(arg0: unknown): unknown;
  clearQueue(): Promise<unknown>;
  getCapabilities(): PlayerAPICapabilities;
  getEvents(): PlayerAPIEvents;
  getQueue(): PlayerAPIQueueQueueState;
  getReferrer(): string;
  getSleepTimerCore(): PlayerAPISleepTimerCore;
  getState(): PlayerAPIState;
  insertIntoQueue(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  pause(arg0: unknown): Promise<unknown>;
  play(arg0: unknown, arg1: unknown): Promise<unknown>;
  playAsNextInQueue(arg0: unknown): Promise<unknown>;
  referrer: string;
  refreshCurrentContext(): Promise<unknown>;
  removeFromQueue(arg0: unknown): Promise<unknown>;
  reorderQueue(arg0: unknown, arg1: unknown): Promise<unknown>;
  resume(arg0: unknown): Promise<unknown>;
  seekBackward(arg0: unknown, arg1: unknown): Promise<unknown>;
  seekBy(arg0: unknown): Promise<unknown>;
  seekForward(arg0: unknown, arg1: unknown): Promise<unknown>;
  seekTo(arg0: unknown): Promise<unknown>;
  sendSignal(arg0: unknown, arg1: unknown): Promise<unknown>;
  setDefaultFeatureVersion(arg0: unknown): unknown;
  setReferrer(arg0: unknown): unknown;
  setRepeat(arg0: unknown): Promise<unknown>;
  setShuffle(arg0: unknown): Promise<unknown>;
  setSleepTimer(arg0: unknown): Promise<unknown>;
  setSpeed(arg0: unknown): Promise<unknown>;
  skipTo(arg0: unknown): Promise<unknown>;
  skipToNext(arg0: unknown): Promise<unknown>;
  skipToPrevious(): Promise<unknown>;
  updateContext(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
}

export interface PlayHistoryAPI {
  _cache: PlayHistoryAPICache;
  _events: PlayHistoryAPIEvents;
  _includeEpisodeContentRatingsV2: boolean;
  _loader(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _localFilesAPI: LocalFilesAPI;
  _player: PlayHistoryAPIPlayer;
  getCapabilities(): PlayHistoryAPICapabilities;
  getContents(): Promise<PlayHistoryAPIContents>;
  getEvents(): PlayHistoryAPIEvents;
}

export interface PlaylistAPI {
  _builder: RequestBuilder;
  _canCopy: boolean;
  _events: PlaylistAPIEvents;
  _getPlaylistDecorationPolicies(arg0: unknown, arg1: unknown): unknown;
  _isAgeAssuranceContentEnabled: boolean;
  _isAuthorPageEnabled: boolean;
  _isWatchFeedEntityPagesEnabled: boolean;
  _metadataExtensionsAPI: MetadataExtensions;
  _playlistDataClient: PlaylistAPIEventsDataClient;
  _playlistServiceClient: PlaylistAPIPlaylistServiceClient;
  _resyncAPI: PlaylistResyncAPI;
  add(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  clearAttributes(arg0: unknown, arg1: unknown): Promise<unknown>;
  copy(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  emitUpdate(): unknown;
  getCapabilities(): PlaylistAPICapabilities;
  getContents(arg0: unknown, arg1: unknown): Promise<unknown>;
  getEvents(): PlaylistAPIEvents;
  getItem(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getMetadata(arg0: unknown, arg1: unknown): Promise<unknown>;
  getPlaylist(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getRecommendedAudiobookUris(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getRecommendedBookUris(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getRecommendedEpisodeUris(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getRecommendedTracks(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  move(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  remove(arg0: unknown, arg1: unknown): Promise<unknown>;
  requestLenses(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  resolvePlaylistFormatURI(arg0: unknown): Promise<unknown>;
  resync(arg0: unknown, arg1: unknown): Promise<unknown>;
  sendSignal(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  setAttributes(arg0: unknown, arg1: unknown): Promise<unknown>;
  updateDetails(arg0: unknown, arg1: unknown): Promise<unknown>;
  uploadImage(arg0: unknown): Promise<unknown>;
}

export interface PlaylistMixingAPI {
  _automixClient: PlaylistMixingAPIAutomixClient;
  _isBackendAutoTransitionEnabled(): unknown;
  _metadataExtensionsAPI: MetadataExtensions;
  _playerAPI: PlayerAPI;
  _playlistApi: PlaylistAPI;
  _playlistServiceClient: PlaylistMixingAPIPlaylistServiceClient;
  _stateAPI: PlaylistMixingAPIStateAPI;
  _styleAPI: PlaylistMixingAPIStyleAPI;
  _transitionAPI: PlaylistMixingAPITransitionAPI;
  cleanupTransitionPreview(): Promise<unknown>;
  emitOptOutSignal(arg0: unknown, arg1: unknown): Promise<unknown>;
  getAutoTransitionCandidatesForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown
  ): Promise<unknown>;
  getAutoTransitionForTrackPair(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getBackendAutoTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getBeatmatchOptOutTransitionDuration(): Promise<number>;
  getComposedTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getCustomTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getEqStylesForEqStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
  getFilterFxStylesForFilterFxStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
  getFxStylesForFxStyleIds(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getLoopingBlocksForLoopingStyleIds(arg0: unknown): Promise<unknown>;
  getMaxTransitionLength(): Promise<number>;
  getStylesForPresetIds(arg0: unknown): Promise<unknown>;
  getTransitionPreviewProgress(): null;
  getTransitionPreviewState(): PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState;
  getVolumeStylesForVolumeStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
  invalidateTransitionCache(arg0: unknown): unknown;
  isTransitionPreviewActive(): boolean;
  maybeAutoApplyMixingLens(arg0: unknown): Promise<unknown>;
  playTransition(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  playTransitionPreview(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  setAutoMix(arg0: unknown, arg1: unknown): Promise<unknown>;
  setMixState(arg0: unknown, arg1: unknown): Promise<unknown>;
  setTransitionForTrack(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  stopTransitionPreview(): Promise<unknown>;
  subscribeToPreviewState(arg0: unknown): unknown;
}

export interface PlaylistPermissionsAPI {
  _builder: RequestBuilder;
  _client: PlaylistPermissionsAPIClient;
  _events: PlaylistPermissionsAPIEvents;
  claimPermissions(arg0: unknown, arg1: unknown): Promise<unknown>;
  getBasePermission(arg0: unknown): Promise<unknown>;
  getCapabilities(): Record<string, unknown>;
  getEvents(): PlaylistPermissionsAPIEvents;
  getMembers(arg0: unknown): Promise<unknown>;
  getPermissionGrant(arg0: unknown, arg1: unknown): Promise<unknown>;
  removeMember(arg0: unknown, arg1: unknown): Promise<unknown>;
  setBasePermission(arg0: unknown, arg1: unknown): Promise<unknown>;
  setMemberPermission(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistResyncAPI {
  _playlistServiceClient: PlaylistResyncAPIPlaylistServiceClient;
  lastSync: Map<unknown, unknown>;
  maybeResync(arg0: unknown): Promise<unknown>;
  resync(arg0: unknown): Promise<unknown>;
}

export interface PrivateSessionAPI {
  _scrobble: PrivateSessionAPIScrobble;
  getCapabilities(): PlayHistoryAPICapabilities;
  setPrivateSession(arg0: unknown): Promise<unknown>;
  subscribeToPrivateSession(arg0: unknown): unknown;
}

export interface ProductStateAPI {
  _inFlightCache: ProductStateAPIInFlightCache;
  _subs: Set<(() => unknown) | ((arg0: unknown) => unknown)>;
  cache: ProductStateAPICache;
  getCachedValues(): Record<string, string>;
  getValues(): Promise<Record<string, string>>;
  mapKeys(arg0: unknown): unknown;
  notifySubscribers(arg0: unknown): unknown;
  productStateApi: ProductStateAPIProductStateApi;
  setValues(arg0: unknown): Promise<unknown>;
  subValues(arg0: unknown): unknown;
}

export interface PromptedPlaylistsAPI {
  _client: PromptedPlaylistsAPIClient;
  _events: PromptedPlaylistsAPIEvents;
  _movePlaylistWhenReady(arg0: unknown, arg1: unknown): unknown;
  _parseRpcError(arg0: unknown): unknown;
  _playlistAPI: PlaylistAPI;
  _playlistDataClient: PromptedPlaylistsAPIPlaylistDataClient;
  _playlistServiceClient: PromptedPlaylistsAPIPlaylistServiceClient;
  _rootlistAPI: RootlistAPI;
  _userAPI: UserAPI;
  _username: string;
  editPrompt(arg0: unknown, arg1: unknown): Promise<unknown>;
  getEvents(): PromptedPlaylistsAPIEvents;
  getSuggestions(): Promise<PromptedPlaylistsAPISuggestions>;
  getUsername(): Promise<string>;
  onPlaylistOperation(arg0: unknown): unknown;
  refreshPlaylist(arg0: unknown): Promise<unknown>;
  setRefreshMetadata(arg0: unknown, arg1: unknown): Promise<unknown>;
  writePrompt(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
}

export interface PubSubAPI {
  _connectionId: Promise<string>;
  _events: PubSubAPIEvents;
  _isDeveloperMode: boolean;
  _messages: Array<unknown>;
  _subscribeToConnectionId(arg0: unknown): unknown;
  _subscribeToMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _subscriptions: Map<
    number,
    | PubSubAPISubscriptionsValue
    | PubSubAPISubscriptionsValue2
    | PubSubAPISubscriptionsValue3
    | PubSubAPISubscriptionsValue4
    | PubSubAPISubscriptionsValue5
    | PubSubAPISubscriptionsValue6
    | PubSubAPISubscriptionsValue7
  >;
  cancelSubscription(arg0: unknown): Promise<unknown>;
  createSubscription(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getConnectionId(): Promise<string>;
  getEvents(): PubSubAPIEvents;
  getMessages(): Array<unknown>;
  getSubscriptions(): Array<
    | PubSubAPISubscriptionsValue2
    | PubSubAPISubscriptionsValue3
    | PubSubAPISubscriptionsValue4
    | PubSubAPISubscriptionsValue5
    | PubSubAPISubscriptionsValue6
    | PubSubAPISubscriptionsValue7
  >;
  onConnectionId(arg0: unknown): unknown;
  refreshSubscription(arg0: unknown, arg1: unknown): Promise<unknown>;
  subscribe(arg0: unknown): unknown;
}

export interface RecentlyPlayedAPI {
  _cancellable: RecentlyPlayedAPICancellable;
  _client: RecentlyPlayedAPIClient;
  _contexts: Array<
    | RecentlyPlayedAPIContextsItem
    | RecentlyPlayedAPIContextsItem2
    | RecentlyPlayedAPIContextsItem3
    | RecentlyPlayedAPIContextsItem4
  >;
  _events: RecentlyPlayedAPIEvents;
  _isAuthorPageEnabled: boolean;
  getContexts(): Array<
    | RecentlyPlayedAPIContextsItem
    | RecentlyPlayedAPIContextsItem2
    | RecentlyPlayedAPIContextsItem3
    | RecentlyPlayedAPIContextsItem4
  >;
  getEvents(): RecentlyPlayedAPIEvents;
  startListening(): unknown;
}

export interface RecentsAPI {
  getCapabilities(): RecentsAPICapabilities;
  getContents(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  metadataExtensionsAPI: MetadataExtensions;
  playlistDataClient: RecentsAPIPlaylistDataClient;
  playlistResyncAPI: PlaylistResyncAPI;
}

export interface RemoteConfigDebugAPI {
  _client: RemoteConfigDebugAPIClient;
  _configuration: RemoteConfiguration;
  _definitions: Array<
    | RemoteConfigDebugAPIDefinitionsItem
    | RemoteConfigDebugAPIDefinitionsItem2
    | RemoteConfigDebugAPIDefinitionsItem3
  >;
  _events: RemoteConfigDebugAPIEvents;
  _localConfiguration: RemoteConfigDebugAPILocalConfiguration;
  _localStorageAPI: LocalStorageAPI;
  _overrides: RemoteConfigDebugAPIOverrides;
  _properties: Array<
    | RemoteConfigDebugAPIPropertiesItem
    | RemoteConfigDebugAPIPropertiesItem2
    | RemoteConfigDebugAPIPropertiesItem3
    | RemoteConfigDebugAPIPropertiesItem4
  >;
  _reload(): unknown;
  _restart(): Promise<unknown>;
  clearOverrides(): Promise<unknown>;
  getClearOverridesEffect(): Promise<RemoteConfigDebugAPIClearOverridesEffect>;
  getEvents(): RemoteConfigDebugAPIEvents;
  getLocalConfiguration(): RemoteConfigDebugAPILocalConfiguration;
  getOverrideEffect(arg0: unknown): unknown;
  getProperties(): Promise<
    Array<
      | RemoteConfigDebugAPIPropertiesItem
      | RemoteConfigDebugAPIPropertiesItem10
      | RemoteConfigDebugAPIPropertiesItem2
      | RemoteConfigDebugAPIPropertiesItem3
      | RemoteConfigDebugAPIPropertiesItem5
      | RemoteConfigDebugAPIPropertiesItem6
      | RemoteConfigDebugAPIPropertiesItem7
      | RemoteConfigDebugAPIPropertiesItem8
      | RemoteConfigDebugAPIPropertiesItem9
    >
  >;
  runOverrideEffects(arg0: unknown): Promise<unknown>;
  setOverride(arg0: unknown): Promise<unknown>;
  setOverrides(arg0: unknown): Promise<unknown>;
  update(arg0: unknown): Promise<unknown>;
}

export interface ReportAPI {
  _playlistAPI: PlaylistAPI;
  _productState: ReportAPIProductState;
  canReportPlaylist(arg0: unknown, arg1: unknown): unknown;
  getReportURL(arg0: unknown, arg1: unknown): Promise<unknown>;
  isURIReportable(arg0: unknown): unknown;
}

export interface RequestBuilder {
  _accessToken: string;
  _globalRequestHeaders: Array<Array<string>>;
  _locale: string;
  _market: string;
  _RequestImplementation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _transport: Transport;
  readonly accessToken: string;
  build(): unknown;
  readonly globalRequestHeaders: Array<Array<string>>;
  readonly locale: string;
  readonly market: string;
  pendingRequests: Set<unknown>;
  resetPendingRequests(): unknown;
  readonly transport: Transport;
}

export interface ResumptionProgressAPI {
  _cache: ResumptionProgressAPICache;
  _client: ResumptionProgressAPIClient;
  getSyncInfo(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface RootlistAPI {
  _cache: Set<string>;
  _events: RootlistAPIEvents;
  _playlistDataClient: RootlistAPIPlaylistDataClient;
  _rootlistDataClient: RootlistAPIRootlistDataClient;
  _rootlistModificationClient: RootlistAPIRootlistModificationClient;
  _yourLibraryClient: RootlistAPIEventsYourLibraryClient;
  add(arg0: unknown, arg1: unknown): Promise<unknown>;
  applyModification(arg0: unknown): Promise<unknown>;
  contains(arg0: unknown): Promise<unknown>;
  containsSync(arg0: unknown): unknown;
  createFolder(arg0: unknown, arg1: unknown): Promise<unknown>;
  createPlaylist(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getCapabilities(): RootlistAPICapabilities;
  getContents(): Promise<RootlistAPIContents>;
  getEvents(): RootlistAPIEvents;
  getMetadata(): Promise<RootlistAPIMetadata>;
  getPublishedState(arg0: unknown): Promise<unknown>;
  move(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  moveFolder(arg0: unknown, arg1: unknown): Promise<unknown>;
  onUpdateItems(arg0: unknown, arg1: unknown): unknown;
  remove(arg0: unknown): Promise<unknown>;
  removeFolder(arg0: unknown): Promise<unknown>;
  renameFolder(arg0: unknown, arg1: unknown): Promise<unknown>;
  setPublishedState(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface SandboxSetupAPI {
  _checkInFlight: boolean;
  _checkStatus(): unknown;
  _clearSetupStream(): unknown;
  _client: SandboxSetupAPIClient;
  _completeStatusCheck(): unknown;
  _disposed: boolean;
  _handleSetupEvent(arg0: unknown, arg1: unknown): unknown;
  _listeners: Set<unknown>;
  _publish(arg0: unknown): unknown;
  _scheduleStatusRefresh(): unknown;
  _setupAttempt: number;
  _setupCancellable: null;
  _snapshot: SandboxSetupAPISnapshot;
  _statusRefreshRequested: boolean;
  _statusRefreshTimer: null;
  dispose(): unknown;
  getSnapshot(): SandboxSetupAPISnapshot;
  runSetup(): unknown;
  subscribe(arg0: unknown): unknown;
}

export interface SettingsAPI {
  autoPlay: SettingsAPIAutoPlay;
  contentPreferences: SettingsAPIContentPreferences;
  display: SettingsAPIDisplay;
  employee: SettingsAPIEmployee;
  hardwareAcceleration: SettingsAPIHardwareAcceleration;
  language: SettingsAPILanguage;
  playback: SettingsAPIPlayback;
  proxySettings: SettingsAPIProxySettings;
  quality: SettingsAPIQuality;
  shuffle: SettingsAPIShuffle;
  social: SettingsAPISocial;
  startupBehaviour: SettingsAPIStartupBehaviour;
  storage: SettingsAPIStorage;
  viewportZoom: SettingsAPIViewportZoom;
}

export interface ShowAPI {
  _builder: RequestBuilder;
  _events: ShowAPIEvents;
  _fetchItemDetails(arg0: unknown): Promise<unknown>;
  _fetchItemsDetailsProgressResumptionFromShowResponse(arg0: unknown): Promise<unknown>;
  _graphQLLoader(arg0: unknown, arg1: unknown): Promise<unknown>;
  _includeContentCapabilityTrait: boolean;
  _isAgeAssuranceContentEnabled: boolean;
  _isAuthorPageEnabled: boolean;
  _isLibraryUserCustomizationDistributionEnabled: boolean;
  _metadataExtensionsAPI: MetadataExtensions;
  _onShowAccessUpdate(arg0: unknown): Promise<unknown>;
  _podcast_paywalls_client: ShowAPIPodcastPaywallsClient;
  _pubSubAPI: PubSubAPI;
  _resumption_progress_client: ShowAPIResumptionProgressClient;
  _show_service_client: ShowAPIEventsShowClient;
  capabilities: ShowAPICapabilities;
  getAccessInfo(arg0: unknown): Promise<unknown>;
  getBookContents(arg0: unknown, arg1: unknown): Promise<unknown>;
  getContents(arg0: unknown, arg1: unknown): Promise<unknown>;
  getEpisodeOrChapter(arg0: unknown): Promise<unknown>;
  getEvents(): ShowAPIEvents;
  getMetadata(arg0: unknown): Promise<unknown>;
  getPlayerFilter(): string;
  getPlayerSort(arg0: unknown): unknown;
  getShowPlayedState(arg0: unknown): Promise<unknown>;
  invalidateShowMetadataCaches(arg0: unknown): Promise<unknown>;
  markShowPlayedLegacy(arg0: unknown, arg1: unknown): Promise<unknown>;
  updateUserRating(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ShuffleAPI {
  _centralizedContextualShuffle: ContextualShuffleAPI;
  _connectDevicesAPI: ConnectDevicesAPI;
  _contextPlayer: ShuffleAPIContextPlayer;
  _events: ShuffleAPIEvents;
  _getAvailableShuffleModesFromPlayerState(arg0: unknown): Promise<unknown>;
  _isContextUriActiveInPlayerState(arg0: unknown, arg1: unknown): unknown;
  _isDsaEnabled: boolean;
  _player: PlayerAPI;
  _playlistAPI: PlaylistAPI;
  _productStateApi: ProductStateAPI;
  _sessionShuffleStates: Map<unknown, unknown>;
  _smartShuffleEligibility: SmartShuffleEligibilityAPI;
  _syncShuffle(arg0: unknown, arg1: unknown): Promise<unknown>;
  getAvailableShuffleModes(arg0: unknown): Promise<unknown>;
  getEvents(): ShuffleAPIEvents;
  getShuffle(arg0: unknown): Promise<unknown>;
  setShuffle(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
}

export interface SingAlongAPI {
  getCapabilities(): PlayHistoryAPICapabilities;
  getStatus(): Promise<string>;
  karaokeServiceClient: SingAlongAPIKaraokeServiceClient;
  setStatus(arg0: unknown): Promise<unknown>;
  setVocalVolume(arg0: unknown): Promise<unknown>;
}

export interface SmartShuffleEligibilityAPI {
  _metadataExtensionsAPI: MetadataExtensions;
  getEligibility(arg0: unknown): Promise<unknown>;
}

export interface SocialConnectAPI {
  addJamExperienceListener(arg0: unknown): unknown;
  approvalCoordinator: SocialConnectAPIApprovalCoordinator;
  canApplyMembershipResponse(arg0: unknown, arg1: unknown): unknown;
  canApplySessionResponse(arg0: unknown, arg1: unknown): unknown;
  cancelApprovalRequest(arg0: unknown): unknown;
  cleanupSession(): unknown;
  createSession(arg0: unknown): Promise<unknown>;
  currentSession: null;
  decideApprovalRequest(arg0: unknown, arg1: unknown): unknown;
  deleteSession(): Promise<unknown>;
  departedSessions: Map<unknown, unknown>;
  emitRemoteSessionLeft(arg0: unknown): unknown;
  emitSessionEnded(arg0: unknown): unknown;
  events: SocialConnectAPIApprovalCoordinatorApiEvents;
  fetchBroadcastStatus(): Promise<unknown>;
  fetchCurrentSession(): Promise<unknown>;
  fetchCurrentSessionWithCache(): unknown;
  fetchShortLinkInFlightCache: SocialConnectAPIFetchShortLinkInFlightCache;
  getApprovalState(): SocialConnectAPIApprovalCoordinatorApprovalState;
  getBroadcastingEvents(): SocialConnectAPIBroadcastingEvents;
  getBroadcastStatus(arg0: unknown, arg1: unknown): unknown;
  getCachedShortInviteLink(arg0: unknown, arg1: unknown): unknown;
  getCurrentSession(arg0: unknown): unknown;
  getEnabled(): string;
  getEvents(): SocialConnectAPIApprovalCoordinatorApiEvents;
  getJamExperience(): string;
  getJamJoinInfo(arg0: unknown): unknown;
  getJamJoinInfoWithShortLinks(arg0: unknown, arg1: unknown): Promise<unknown>;
  getJoinTokenFromConnectDeviceId(arg0: unknown): Promise<unknown>;
  getListeningActivityJam(arg0: unknown): Promise<unknown>;
  getLocalNetSessionDevices(): SocialConnectAPILocalNetSessionDevices;
  getOrCreateSession(arg0: unknown): Promise<unknown>;
  getOrCreateSessionInFlightCache: SocialConnectAPIOrCreateSessionInFlightCache;
  getSelectedBroadcastStatus(arg0: unknown, arg1: unknown): unknown;
  getSessionInfo(arg0: unknown): Promise<unknown>;
  getShortInviteLink(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getShortInviteLinks(arg0: unknown, arg1: unknown): Promise<unknown>;
  handleJamSessionResponse(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  handleSessionMessage(arg0: unknown): unknown;
  handleSessionUpdate(arg0: unknown): Promise<unknown>;
  isSessionNewer(arg0: unknown): unknown;
  jamStatus: SocialConnectAPIApprovalCoordinatorJamStatus;
  joinSession(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown
  ): Promise<unknown>;
  kickAllParticipants(arg0: unknown): Promise<unknown>;
  lastCleanupGeneration: number;
  lastDepartureGeneration: number;
  leaveSession(): Promise<unknown>;
  maybeEmitLeaveOrJoin(arg0: unknown, arg1: unknown): unknown;
  membershipUpdate: Promise<null>;
  pendingMembershipRequest: null;
  pendingSessionUpdate: null;
  refreshApprovalState(): unknown;
  rejectAllApprovalRequests(): unknown;
  removeSessionMember(arg0: unknown): Promise<unknown>;
  requestJoinApproval(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  requestMembership(arg0: unknown): Promise<unknown>;
  requestPermissionUpgrade(arg0: unknown): unknown;
  resolveJam(arg0: unknown): Promise<unknown>;
  serviceEvents: SocialConnectAPIServiceEvents;
  sessionGeneration: number;
  setBroadcastStatus(arg0: unknown, arg1: unknown): Promise<unknown>;
  setCurrentSession(arg0: unknown): unknown;
  setParticipantVolumeControl(arg0: unknown): Promise<unknown>;
  setQueueOnlyMode(arg0: unknown): Promise<unknown>;
  setStreamBroadcastStatus(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  shortLinkCaches: SocialConnectAPIShortLinkCaches;
  socialConnectBroadcastingAPI: SocialConnectAPISocialConnectBroadcastingAPI;
  socialConnectConfig: string;
  socialConnectProductState: SocialConnectAPISocialConnectProductState;
  socialConnectServiceClient: SocialConnectAPIApprovalCoordinatorService;
  startStatusRecovery(): unknown;
  subscribeToApprovalState(arg0: unknown): unknown;
  subscribeToMembershipUpgradeMessages(arg0: unknown): unknown;
  urlDispenserServiceClient: UrlDispenserServiceClient;
  waitForActiveOrLocalDeviceId(): unknown;
}

export interface SocialPromptingAPI {
  _post(arg0: unknown, arg1: unknown): Promise<unknown>;
  _transport: Transport;
  generate(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  getFilterPills(arg0: unknown): Promise<unknown>;
  getSuggestedPrompts(arg0: unknown): Promise<unknown>;
}

export interface StandalonePlayerCoordinatorAPI {
  codecPriorities: StandalonePlayerCoordinatorAPICodecPriorities;
  connectDevicesAPI: ConnectDevicesAPI;
  createStandalonePlayerInstance(arg0: unknown): unknown;
  currentActiveInstance: null;
  currentPlayerVolume: number;
  deleteStandalonePlayerInstance(arg0: unknown): unknown;
  inactivateInstance(arg0: unknown): unknown;
  instances: StandalonePlayerCoordinatorAPIInstances;
  outroReporter: StandalonePlayerCoordinatorAPIOutroReporter;
  playbackAPI: PlaybackAPI;
  playerAPI: PlayerAPI;
  setupPlayerListeners(): unknown;
  setupStandalonePlayerListeners(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  transport: Transport;
}

export interface StudioInstallerAPI {
  _bytesReceived: number;
  _bytesTotal: number;
  _clearInstallStream(): unknown;
  _client: StudioInstallerAPIClient;
  _error: null;
  _handleInstallEvent(arg0: unknown): unknown;
  _handleStatusEvent(arg0: unknown): unknown;
  _installCancellable: null;
  _listeners: Set<(arg0: unknown) => unknown>;
  _notify(): unknown;
  _setStatus(arg0: unknown): unknown;
  _startStatusSubscription(): unknown;
  _status: string;
  _statusCancellable: StudioInstallerAPIStatusCancellable;
  getSnapshot(): StudioInstallerAPISnapshot;
  install(): unknown;
  openStudio(): unknown;
  subscribe(arg0: unknown): unknown;
}

export interface SuperConnectAPI {
  _connection?: unknown;
  _mcpMutation(arg0: unknown, arg1: unknown): Promise<unknown>;
  _readMcpError(arg0: unknown, arg1: unknown): Promise<unknown>;
  _requestBuilder: RequestBuilder;
  _scClient: SuperConnectAPIScClient;
  abortAgent(arg0: unknown): Promise<unknown>;
  addMcpServer(arg0: unknown, arg1: unknown): Promise<unknown>;
  bootstrapOrchestratorCredentials(): Promise<unknown>;
  createEventSource(arg0: unknown, arg1: unknown): unknown;
  createOrGetSession(): Promise<unknown>;
  deleteManagedSkill(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  fetchAgents(arg0: unknown, arg1: unknown): Promise<unknown>;
  fetchAgentStatus(arg0: unknown): Promise<unknown>;
  fetchIdeasPortfolio(arg0: unknown): unknown;
  fetchManagedSkills(arg0: unknown): unknown;
  fetchMcpServers(arg0: unknown): Promise<unknown>;
  forConnection(arg0: unknown): unknown;
  gatewayDependencies(arg0: unknown): unknown;
  getKeepAwakeStatus(): Promise<PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState>;
  getMcpAuthorizationUrl(arg0: unknown): Promise<unknown>;
  removeMcpServer(arg0: unknown): Promise<unknown>;
  restartMcpServer(arg0: unknown): Promise<unknown>;
  sendMessage(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  toggleManagedSkill(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface TimeKeeper {
  buffer: Array<unknown>;
  builders: Map<unknown, unknown>;
  getMeasurementBuilderByCategory(arg0: unknown): unknown;
  makeTimeMeasurementBuilder(arg0: unknown): unknown;
  reporter: TimeKeeperReporter;
  send(arg0: unknown): unknown;
  setTimeReporter(arg0: unknown): unknown;
}

export type TokenProvider = TokenProviderDesktop;

export interface TokenProviderDesktop {
  _activeLoad: null;
  _callbackResponses: Array<unknown>;
  _callbacks: Array<(arg0: unknown) => unknown>;
  _client: TokenProviderDesktopClient;
  _queuedForceRefresh: null;
  _reportError(arg0: unknown): unknown;
  _token: TokenProviderDesktopToken;
  _tokenClearedSubscription: TokenProviderDesktopTokenClearedSubscription;
  _tokenClearListeners: Set<() => unknown>;
  addOnNewTokenResponse(arg0: unknown): unknown;
  addOnTokenChanged(arg0: unknown): unknown;
  dispose(): unknown;
  getToken(): Promise<TokenProviderDesktopToken>;
  handleTokenCleared(): unknown;
  invalidate(): unknown;
  loadToken(): Promise<unknown>;
  queueForceRefresh(arg0: unknown): unknown;
  reportErrorSafely(arg0: unknown): unknown;
  startLoad(arg0: unknown): unknown;
  subscribeToTokenClear(arg0: unknown): unknown;
}

export interface Transport {
  _authenticate(arg0: unknown): Promise<unknown>;
  _authenticateCalled: boolean;
  _authenticateWithToken(arg0: unknown): unknown;
  _authenticationPromise: null;
  _connect(): unknown;
  _connectCalled: boolean;
  _connectionObserver: TransportConnectionObserver;
  _connectToEndpoints(arg0: unknown): unknown;
  _counter: TransportCounter;
  _createReconnector(): unknown;
  _disableAutoLogout: boolean;
  _disconnect(arg0: unknown): Promise<unknown>;
  _disconnectBeforeUnload: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _endpoints: TransportEndpoints;
  _endpointsProvider(arg0: unknown): Promise<unknown>;
  _Fetch: TransportFetch;
  _forcePolyfillTypes: Record<string, unknown>;
  _getQuickDisconnectTimeout(): unknown;
  _handleRetriedRequestError(arg0: unknown): unknown;
  _init(): unknown;
  _initTime: number;
  _isReconnecting: boolean;
  _lastDisconnect: number;
  _lastToken: string;
  _lastTokenExpiry: number;
  _listeners: TransportListeners;
  _metaListeners: TransportMetaListeners;
  _onAddListener(arg0: unknown, arg1: unknown): unknown;
  _onAuthenticated(arg0: unknown): unknown;
  _onAuthenticationFailed(arg0: unknown, arg1: unknown): unknown;
  _onConnected(): unknown;
  _onLogout(): unknown;
  _onOffline(): unknown;
  _onOnline(): unknown;
  _onPluginDisconnected(arg0: unknown): unknown;
  _onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  _ownerRef: Record<string, unknown>;
  _parseProvidedToken(arg0: unknown): unknown;
  _performConnect(): Promise<unknown>;
  _performDisconnect(arg0: unknown): unknown;
  _pluginMediator: TransportPluginMediator;
  _plugins: Record<string, AuthorizationPlugin | TransportPluginsValue | TransportPluginsValue2>;
  _processRequestArgs(arg0: unknown): Promise<unknown>;
  _quickDisconnectCount: number;
  _reconnectionRetries: number;
  _reconnectTimeout: number;
  _refreshToken(): Promise<unknown>;
  _refreshTokenPromise: null;
  _requestMode: string;
  _runStateAwareQueues(arg0: unknown, arg1: unknown): unknown;
  _sendFireAndForgetRequest(arg0: unknown): Promise<unknown>;
  _sendRequest(arg0: unknown): unknown;
  _sendRetriedRequest(arg0: unknown, arg1: unknown): Promise<unknown>;
  _setAuthHeader(arg0: unknown, arg1: unknown): Promise<unknown>;
  _stateAwareListeners: TransportStateAwareListeners;
  _stateAwareOperationMetrics: TransportStateAwareOperationMetrics;
  _stateAwareRunners: TransportStateAwareRunners;
  _stateMask: number;
  _tokenProvider(): Promise<unknown>;
  _tryExpandSpecialURL(arg0: unknown): unknown;
  _tryToReconnect(): unknown;
  _XHR: TransportXHR;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  addPlugin(arg0: unknown, arg1: unknown): unknown;
  appendLastTokenQuery(arg0: unknown): unknown;
  appendTokenQuery(arg0: unknown): unknown;
  authenticate(): unknown;
  connect(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  disconnect(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  forceDisconnect(): unknown;
  forceTokenRefresh(): unknown;
  getConnectionId(): Promise<string>;
  getEndpoints(): TransportEndpoints;
  getInitTime(): number;
  getLastToken(): string;
  getPluginAPI(arg0: unknown): unknown;
  handlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  hasOwnerRef(arg0: unknown): unknown;
  hasPlugin(arg0: unknown): unknown;
  isAuthenticated(): boolean;
  isConnected(): boolean;
  isOnline(): boolean;
  isReconnecting(): boolean;
  matchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  removePlugin(arg0: unknown): unknown;
  request(arg0: unknown, arg1: unknown): unknown;
  toPublic(arg0: unknown): unknown;
  unhandlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unmatchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UpdateAPI {
  _superConnectClient: UpdateAPISuperConnectClient;
  _updateClient: UpdateAPIUpdateClient;
  _versionClient: UpdateAPIVersionClient;
  applyUpdate(): Promise<unknown>;
  getVersionInfo(): Promise<UpdateAPIVersionInfo>;
  prepareUpdate(arg0: unknown): Promise<unknown>;
  subscribe(arg0: unknown): unknown;
}

export interface UrlDispenserServiceClient {
  _builder: RequestBuilder;
  getShortUrl(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface UserAPI {
  _loginClient: UserAPILoginClient;
  _profileServiceClient: UserAPIProfileServiceClient;
  getUser(): Promise<InitialUser>;
}

export interface UserCommentsAPI {
  _loader(arg0: unknown, arg1: unknown): Promise<unknown>;
  addComment(arg0: unknown, arg1: unknown): Promise<unknown>;
  addCommentReaction(arg0: unknown, arg1: unknown): Promise<unknown>;
  addCommentReply(arg0: unknown, arg1: unknown): Promise<unknown>;
  deleteComment(arg0: unknown): Promise<unknown>;
  deleteCommentReaction(arg0: unknown): Promise<unknown>;
  deleteCommentReply(arg0: unknown): Promise<unknown>;
  getCommentReactions(arg0: unknown): Promise<unknown>;
  getCommentReplies(arg0: unknown, arg1: unknown): Promise<unknown>;
  getComments(arg0: unknown, arg1: unknown): Promise<unknown>;
  getTopComments(arg0: unknown): Promise<unknown>;
}

export interface VideoAPI {
  _connectVolumeService: VideoAPIConnectVolumeService;
  _cosmos: Cosmos;
  _esperantoTransport: EsperantoTransport;
  _events: VideoAPIEvents;
  _eventSender: EventSender;
  _factories: Array<(arg0: unknown) => unknown>;
  _failPlaybackOnStreamingReportingError: boolean;
  _hasMinimizeBitrateSupport: boolean;
  _hasPipSupport: boolean;
  _hasSubtitleSupport: boolean;
  _lastQualityState: VideoAPILastQualityState;
  _pendingEventsService: VideoAPIPendingEventsService;
  _pictureInPictureState: boolean;
  _playbackAPI: PlaybackAPI;
  _player: VideoAPIPlayer;
  _prefsClient: VideoAPIPrefsClient;
  _remoteConfigDebugAPI: RemoteConfigDebugAPI;
  _resolver: RemoteConfigurationWithLocalOverrides;
  _seekPanels: null;
  _subtitleLanguages: Array<unknown>;
  _transport: Transport;
  _videoCoordinator: VideoAPIVideoCoordinator;
  createCoreExtensionVideoCoordinator(): Promise<unknown>;
  createLogging(): Promise<unknown>;
  emitVideoQualityState(arg0: unknown): unknown;
  getCapabilities(): VideoAPICapabilities;
  getEvents(): VideoAPIEvents;
  getPictureInPictureState(): boolean;
  getPreferredSubtitleLanguage(): Promise<null>;
  getQuality(): VideoAPILastQualityState;
  getSeekPanels(): null;
  getSubtitleLanguages(): Promise<Array<unknown>>;
  initialize(): Promise<unknown>;
  onManifestLoaded(arg0: unknown): unknown;
  onPictureInPictureChanged(arg0: unknown): unknown;
  optimisticallyUpdateQuality(arg0: unknown): unknown;
  reportVideoMode(arg0: unknown): unknown;
  setFullscreen(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setPip(arg0: unknown): unknown;
  setPreferredSubtitleLanguage(arg0: unknown): Promise<unknown>;
  setQuality(arg0: unknown): unknown;
  setSubtitleLanguages(arg0: unknown): unknown;
  setWindow(arg0: unknown): unknown;
  videoModeToSurface(arg0: unknown): unknown;
}

export interface VideoContainerManager {
  claim(arg0: unknown): unknown;
  createContainerRef(): unknown;
  document: unknown;
  getParkingSurface(): unknown;
  getVideoContainer(): unknown;
  parkingSurfaceElement: unknown;
  release(arg0: unknown): unknown;
  videoContainerElement: unknown;
}

export interface YourLibraryTagsAPI {
  _client: YourLibraryTagsAPIClient;
  _libraryClient: YourLibraryTagsAPILibraryClient;
  isSupported: boolean;
  setFilterOrder(arg0: unknown): Promise<unknown>;
  streamTagFilters(arg0: unknown): unknown;
}

export interface ZoomAPI {
  getCapabilities(): ZoomAPICapabilities;
  getZoomLevel(): Promise<number>;
  setZoomLevel(arg0: unknown): unknown;
  zoomEsperanto: ZoomAPIZoomEsperanto;
  zoomIn(): unknown;
  zoomOut(): unknown;
}

export interface AccessTokenRenewalCoordinatorOptions {
  adoptAccessToken(arg0: unknown): Promise<unknown>;
  enabled: boolean;
  reportError(arg0: unknown): unknown;
  reportMetric(arg0: unknown): unknown;
  retrieveAccessToken(): Promise<unknown>;
  subscribeToRenewalSignal(arg0: unknown): unknown;
}

export interface AccessTokenRenewalCoordinatorRenewalRunner {
  active: boolean;
  generation: number;
  pending: null;
  run(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface AdManagersAdOpportunityLogger {
  client: AdManagersAdOpportunityLoggerClient;
  logOpportunity(arg0: unknown): Promise<unknown>;
}

export interface AdManagersAdOpportunityLoggerClient {
  options: Record<string, unknown>;
  postEvent(arg0: unknown, arg1: unknown): unknown;
  postEventV2(arg0: unknown, arg1: unknown): unknown;
  transport: AdManagersAdOpportunityLoggerClientTransport;
}

export interface AdManagersAdOpportunityLoggerClientTransport {
  _emitTrafficEvent(arg0: unknown): unknown;
  _isTrafficDebugEnabled: boolean;
  _onCancel(): unknown;
  _onSend(): unknown;
  _trafficSubscribers: Set<unknown>;
  call(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  callSingle(arg0: unknown): Promise<unknown>;
  callStream(arg0: unknown, arg1: unknown): unknown;
  subscribeToTraffic(arg0: unknown): unknown;
}

export interface AdManagersAdStateReporter {
  destroy(): unknown;
  enableFocusEventSync: boolean;
  focusState: AdManagersAdStateReporterFocusState;
  history: History;
  historyUnlisten(): unknown;
  initialize(): unknown;
  lastReportedFocus: null;
  onFocusChanged(arg0: unknown): unknown;
  onWindowBlur(): unknown;
  onWindowFocus(): unknown;
  reportStateChange(arg0: unknown, arg1: unknown): unknown;
  stateUpdater(arg0: unknown, arg1: unknown): unknown;
  toViewUri(arg0: unknown): unknown;
}

export interface AdManagersAdStateReporterFocusState {
  addFocusListener(arg0: unknown): unknown;
  hasFocus(): boolean;
  listeners: Array<AdManagersAdStateReporter>;
  removeAllFocusListeners(): unknown;
  removeFocusListener(arg0: unknown): unknown;
}

export interface AdManagersAudio {
  audioApi: AdManagersAudioAudioApi;
  disable(): unknown;
  enable(arg0: unknown): unknown;
  enabled: boolean;
  getContextAdInfo(): Promise<null>;
  getEnabled(): boolean;
  inStreamApi: AdManagersAudioInStreamApi;
  logClick(arg0: unknown, arg1: unknown): Promise<unknown>;
  logMuteEvent(arg0: unknown): Promise<unknown>;
  onAdMessage(arg0: unknown): unknown;
  onInfoCallback(arg0: unknown): unknown;
  subscription: AdManagersAudioInStreamApiInStreamAdsSubscription;
}

export interface AdManagersAudioAudioApi {
  postEvent(arg0: unknown): Promise<unknown>;
}

export interface AdManagersAudioInStreamApi {
  adsCoreConnector: AdManagersAudioInStreamApiAdsCoreConnector;
  disable(): unknown;
  enable(arg0: unknown): unknown;
  enabled: boolean;
  getInStreamAd(): null;
  inStreamAd: null;
  inStreamAdsSubscription: AdManagersAudioInStreamApiInStreamAdsSubscription;
  onAdMessageCallbacks: Array<(arg0: unknown) => unknown>;
  processMessage(arg0: unknown): unknown;
  skipToNext(): unknown;
  subscribeToInStreamAds(): unknown;
}

export interface AdManagersAudioInStreamApiAdsCoreConnector {
  clearAvailableAds(arg0: unknown, arg1: unknown): unknown;
  clearSlot(arg0: unknown, arg1: unknown): unknown;
  createSlot(arg0: unknown, arg1: unknown): unknown;
  enableSlot(arg0: unknown): unknown;
  fetchSlot(arg0: unknown, arg1: unknown): unknown;
  getAd(arg0: unknown, arg1: unknown): Promise<unknown>;
  getAdState(): Promise<AdManagersAudioInStreamApiAdsCoreConnectorAdState>;
  getPreviewAd(arg0: unknown): unknown;
  getSlot(arg0: unknown): unknown;
  getSlotSettings(arg0: unknown): unknown;
  logAudioVolume(arg0: unknown): unknown;
  putState(arg0: unknown, arg1: unknown): unknown;
  putTargeting(arg0: unknown): unknown;
  removeRequestHeader(arg0: unknown, arg1: unknown): unknown;
  setRequestHeader(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  skipToNext(): unknown;
  subscribeToAdFormat(arg0: unknown, arg1: unknown): unknown;
  subscribeToInStreamAds(arg0: unknown): unknown;
  subscribeToProductState(arg0: unknown, arg1: unknown): unknown;
  subscribeToSlot(arg0: unknown, arg1: unknown): unknown;
  subscribeToState(arg0: unknown): unknown;
  triggerSlot(arg0: unknown): unknown;
  updateAdServerEndpoint(arg0: unknown, arg1: unknown): unknown;
  updateAdStateEndpoint(arg0: unknown): unknown;
}

export interface AdManagersAudioInStreamApiAdsCoreConnectorAdState {
  state: AdManagersAudioInStreamApiAdsCoreConnectorAdStateState;
}

export interface AdManagersAudioInStreamApiAdsCoreConnectorAdStateState {
  ad_break_time: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  ad_enabled: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  app_startup_id: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  context_start_stream_time: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  elapsed_stream_time: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  focus: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  is_playing: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  last_ad_break_stream_time: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  on_demand_capped: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  play_context: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  play_feature: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  pod_context: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  pod_session: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  triggered_ad_duration: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  triggered_dummy_ad_duration: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  unix_epoch_of_last_impression: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  unix_epoch_of_last_stream: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
  view_uri: AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime;
}

export interface AdManagersAudioInStreamApiAdsCoreConnectorAdStateStateAdBreakTime {
  changed: bigint;
  value: string;
}

export interface AdManagersAudioInStreamApiInStreamAdsSubscription {
  cancel(): unknown;
}

export interface AdManagersConfig {
  getAdsSlotConfig(): Promise<
    Record<
      string,
      | AdManagersConfigAdsSlotConfigValue
      | AdManagersConfigAdsSlotConfigValue2
      | AdManagersConfigAdsSlotConfigValue3
      | Record<string, unknown>
    >
  >;
}

export interface AdManagersConfigAdsSlotConfigValue {
  app_blacklist: Array<unknown>;
  close_lifetime_ms: number;
  focus_time_elapsed_ms: number;
  iframe_sandboxed_attributes: Array<unknown>;
}

export interface AdManagersConfigAdsSlotConfigValue2 {
  linear: boolean;
}

export interface AdManagersConfigAdsSlotConfigValue3 {
  linear: boolean;
  stream_time_elapsed_ms: number;
}

export interface AdManagersEmbeddedAd {
  adEventLogger: AdManagersEmbeddedAdAdEventLogger;
  embeddedAdErrorLogger: AdManagersEmbeddedAdEmbeddedAdErrorLogger;
  embeddedAdManager: AdManagersEmbeddedAdEmbeddedAdManager;
  embeddedNPVAdEventLogger: AdManagersEmbeddedAdEmbeddedNPVAdEventLogger;
}

export interface AdManagersEmbeddedAdAdEventLogger {
  eventsClient: AdManagersEmbeddedAdAdEventLoggerEventsClient;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logItemEvent(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
}

export interface AdManagersEmbeddedAdAdEventLoggerEventsClient {
  options: Record<string, unknown>;
  postEvent(arg0: unknown, arg1: unknown): unknown;
  postUnmanagedEvent(arg0: unknown, arg1: unknown): unknown;
  subEvent(arg0: unknown, arg1: unknown): unknown;
  transport: AdManagersAdOpportunityLoggerClientTransport;
}

export interface AdManagersEmbeddedAdEmbeddedAdErrorLogger {
  eventSender: EventSender;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AdManagersEmbeddedAdEmbeddedAdManager {
  disable(): unknown;
  embeddedAdsApi: AdManagersEmbeddedAdEmbeddedAdManagerEmbeddedAdsApi;
  enable(arg0: unknown, arg1: unknown): Promise<unknown>;
  fetchAd(): unknown;
  subscription: AdManagersEmbeddedAdEmbeddedAdManagerSubscription;
  triggerSlot(): unknown;
}

export interface AdManagersEmbeddedAdEmbeddedAdManagerEmbeddedAdsApi {
  adsCoreConnector: AdManagersAudioInStreamApiAdsCoreConnector;
  createSlot(): unknown;
  fetchAd(): unknown;
  getSlotSettings(): Promise<AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerCachedSlotSettings>;
  subscribeToSlot(arg0: unknown): unknown;
  triggerSlot(): unknown;
}

export interface AdManagersEmbeddedAdEmbeddedAdManagerSubscription {
  cancel(): unknown;
}

export interface AdManagersEmbeddedAdEmbeddedNPVAdEventLogger {
  eventSender: EventSender;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AdManagersEmbeddedPlaylist {
  embeddedPlaylistAdEventLogger: AdManagersEmbeddedPlaylistEmbeddedPlaylistAdEventLogger;
  embeddedPlaylistManager: AdManagersEmbeddedPlaylistEmbeddedPlaylistManager;
  scrollCardAdEventLogger: AdManagersEmbeddedPlaylistScrollCardAdEventLogger;
}

export interface AdManagersEmbeddedPlaylistEmbeddedPlaylistAdEventLogger {
  eventsClient: AdManagersEmbeddedAdAdEventLoggerEventsClient;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AdManagersEmbeddedPlaylistEmbeddedPlaylistManager {
  cachedSlotSettings: AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerCachedSlotSettings;
  embeddedPlaylistApi: AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerEmbeddedPlaylistApi;
  fetchAd(arg0: unknown): Promise<unknown>;
  getSlotSettings(): Promise<AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerCachedSlotSettings>;
}

export interface AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerCachedSlotSettings {
  displayTimeInterval?: unknown;
  enabled: boolean;
  expiryTimeInterval: bigint;
  id: string;
  streamTimeInterval?: unknown;
}

export interface AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerEmbeddedPlaylistApi {
  adsCoreConnector: AdManagersAudioInStreamApiAdsCoreConnector;
  createSlot(): unknown;
  fetchAd(arg0: unknown): unknown;
  getSlotSettings(): Promise<AdManagersEmbeddedPlaylistEmbeddedPlaylistManagerCachedSlotSettings>;
}

export interface AdManagersEmbeddedPlaylistScrollCardAdEventLogger {
  appStartupId: string;
  eventSender: EventSender;
  fireTrackingEvent(arg0: unknown): unknown;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AdManagersHome {
  fetchHomeAd(): Promise<unknown>;
  logger: AdManagersHomeLogger;
}

export interface AdManagersHomeLogger {
  eventsClient: AdManagersEmbeddedAdAdEventLoggerEventsClient;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AdManagersLeaderboard {
  adToLeaderboard(arg0: unknown): unknown;
  cachedConfig: AdManagersLeaderboardCachedConfig;
  clearCurrentAd(): unknown;
  currentAd: AdManagersLeaderboardCurrentAd;
  disableLeaderboard(): unknown;
  disableLeaderboardMessageHandler(): unknown;
  domTarget?: unknown;
  enabled: boolean;
  enableLeaderboard(): unknown;
  enableLeaderboardMessageHandler(): unknown;
  fetchAndDisplayLeaderboard(): Promise<unknown>;
  fetching: boolean;
  focusState: AdManagersLeaderboardFocusState;
  getCurrentAd(): AdManagersLeaderboardCurrentAd;
  handleEmptyLeaderboardSlot(): unknown;
  handleLeaderboardMessage(arg0: unknown): unknown;
  isAllowedOrigin(arg0: unknown): unknown;
  leaderboardApi: AdManagersLeaderboardLeaderboardApi;
  leaderboardWrapper: null;
  logLeaderboardEvent(arg0: unknown): unknown;
  notifyOnChangeListener(): unknown;
  offlineObserver: AdManagersLeaderboardOfflineObserver;
  onAdChangeListeners: Set<unknown>;
  onAdSlotEvent(arg0: unknown): unknown;
  onFocusChanged(arg0: unknown): unknown;
  onNavigationChanged(): unknown;
  refreshDecisioner: AdManagersLeaderboardRefreshDecisioner;
  refreshLeaderboard(): unknown;
  remoteFrameSrc: string;
  renderLeaderboard(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  requestConfig(): Promise<unknown>;
  requestSlot(arg0: unknown): unknown;
  setCurrentAd(arg0: unknown): unknown;
  setLeaderboardElement(arg0: unknown): unknown;
  subscribeToAdChange(arg0: unknown): unknown;
  subscription?: unknown;
  teardownCurrentAd(): unknown;
}

export interface AdManagersLeaderboardCachedConfig {
  displayTimeIntervalMs: number;
  timeInViewThresholdMs: number;
}

export interface AdManagersLeaderboardCurrentAd {
  ad: null;
}

export interface AdManagersLeaderboardFocusState {
  addFocusListener(arg0: unknown): unknown;
  hasFocus(): boolean;
  listeners: Array<unknown>;
  removeAllFocusListeners(): unknown;
  removeFocusListener(arg0: unknown): unknown;
}

export interface AdManagersLeaderboardLeaderboardApi {
  adsCoreConnector: AdManagersAudioInStreamApiAdsCoreConnector;
  coerceDisplayTimeIntervalMs(arg0: unknown): unknown;
  createAndEnableSlot(arg0: unknown): Promise<unknown>;
  getConfig(): Promise<AdManagersLeaderboardCachedConfig>;
  getSlot(arg0: unknown): Promise<unknown>;
  logEvent(arg0: unknown, arg1: unknown): Promise<unknown>;
  normalizeConfig(arg0: unknown): unknown;
  subscribeToSlotType(arg0: unknown, arg1: unknown): unknown;
}

export interface AdManagersLeaderboardOfflineObserver {
  getOnlineStatus(): boolean;
  isOnline: boolean;
}

export interface AdManagersLeaderboardRefreshDecisioner {
  delegate: AdManagersLeaderboard;
  focusState: AdManagersLeaderboardFocusState;
  isPastViewThreshold(): Promise<boolean>;
  lastOnlineStatus: boolean;
  notifyRefreshIfPossible(): Promise<unknown>;
  onFocusChanged(arg0: unknown): unknown;
  onLeaderboardDisabled(): unknown;
  onLeaderboardEnabled(): unknown;
  onlineStateChanged(arg0: unknown): unknown;
  onNavigationChanged(): unknown;
  onNoAdAvailable(): Promise<unknown>;
  onViewLoaded(): Promise<unknown>;
  onViewUnloaded(): unknown;
  refreshTimeout?: unknown;
  setRefreshDelegate(arg0: unknown): unknown;
  startRefreshTimer(): unknown;
  timeOfLastViewUpdate: number;
  triggerRefresh(): unknown;
  updateViewTimer(): Promise<unknown>;
  viewTimer: number;
}

export interface AdManagersSurvey {
  logger: AdManagersSurveyLogger;
}

export interface AdManagersSurveyLogger {
  eventSender: EventSender;
  getAdData(): null;
  inStreamApi: AdManagersAudioInStreamApi;
  logAdError(arg0: unknown): unknown;
  logAdEvent(arg0: unknown): unknown;
  logAdPreferenceChangedEvent(arg0: unknown): unknown;
  logSurveyAdEventWithAd(arg0: unknown): unknown;
  logSurveyAdEventWithoutAd(arg0: unknown): unknown;
}

export interface AdManagersVto {
  factories: Array<(arg0: unknown) => unknown>;
  manager: AdManagersVtoManager;
}

export interface AdManagersVtoManager {
  active: boolean;
  cleanupSkipListener(): unknown;
  currentSkipObserver: null;
  disable(): unknown;
  enable(arg0: unknown): unknown;
  enabled: boolean;
  focusState: AdManagersVtoManagerFocusState;
  getEnabled(): boolean;
  handleApplicationGainedFocus(): Promise<unknown>;
  handleApplicationLostFocus(): Promise<unknown>;
  inStreamApi: AdManagersAudioInStreamApi;
  listener: AdManagersVtoManagerListener;
  log(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logEvent(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  onAdMessage(arg0: unknown): unknown;
  onCreated(arg0: unknown): unknown;
  onEnded(arg0: unknown, arg1: unknown): unknown;
  onFocusChanged(arg0: unknown): unknown;
  onReady(): unknown;
  onRender(): unknown;
  onStarted(arg0: unknown): unknown;
  onStateUpdate(arg0: unknown): unknown;
  parseInfo(arg0: unknown): unknown;
  playbackState: null;
  playerAPI: PlayerAPI;
  removeSkipListener: null;
  resetState(): unknown;
  setSkipObserver(arg0: unknown): unknown;
  subscription: AdManagersAudioInStreamApiInStreamAdsSubscription;
  videoTakeoverApi: AdManagersVtoManagerVideoTakeoverApi;
}

export interface AdManagersVtoManagerFocusState {
  addFocusListener(arg0: unknown): unknown;
  hasFocus(): boolean;
  listeners: Array<AdManagersVtoManager>;
  removeAllFocusListeners(): unknown;
  removeFocusListener(arg0: unknown): unknown;
}

export interface AdManagersVtoManagerListener {
  onCreated(): unknown;
  onEnded(): unknown;
  onInfo(arg0: unknown): unknown;
  onStarted(): unknown;
}

export interface AdManagersVtoManagerVideoTakeoverApi {
  esperantoConnector: AdManagersAudioInStreamApiAdsCoreConnector;
  patchTargeting(arg0: unknown, arg1: unknown): Promise<unknown>;
  postEvent(arg0: unknown): Promise<unknown>;
}

export interface AgentTimelineAPICapabilities {
  supportsStreaming: boolean;
  supportsThinking: boolean;
}

export interface AgentTimelineAPIEvents {
  _emitter: AgentTimelineAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AgentTimelineAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface APPROVALREQUESTUPDATEItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface APPROVALREQUESTUPDATEItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface APPROVALREQUESTUPDATEItem3 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface APPROVALSTATEINVALIDATEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface APPROVALSTATEINVALIDATEDItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface AssistedCurationAPIHandlers {
  liked_songs(arg0: unknown): unknown;
  recently_played(arg0: unknown): unknown;
  suggested_audiobooks(arg0: unknown): unknown;
  suggested_episodes(arg0: unknown): unknown;
  suggested_tracks(arg0: unknown): unknown;
}

export interface AssistedCurationAPIRecentlyPlayedClient {
  options: Record<string, unknown>;
  stream(arg0: unknown, arg1: unknown): unknown;
  tracks(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface AudiobookCappingAPICappingStatus {
  explanation: AudiobookCappingAPICappingStatusExplanation;
  isCapped: boolean;
}

export interface AudiobookCappingAPICappingStatusExplanation {
  body: string;
  cta: string;
  ctaUrl: string;
  dismiss: string;
  secondaryCta: string;
  secondaryCtaUrl: string;
  title: string;
}

export interface AudiobookCappingAPIEvents {
  _emitter: AudiobookCappingAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AudiobookCappingAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface AudiobookCappingAPIFetcher {
  _builder: RequestBuilder;
  _inFlightPromise: null;
  fetch(): Promise<unknown>;
}

export interface AudioOutputDevicesAPIAudioObserver {
  getAudioOutputDevices(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface AudioOutputDevicesAPIDevicesItem {
  fullName: string;
  id: string;
  isDefaultDevice: boolean;
  name: string;
  terminalType: string;
  transportType: string;
}

export interface AudioOutputDevicesAPIEvents {
  _emitter: AudioOutputDevicesAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AudioOutputDevicesAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AudioOutputDevicesAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface AudioOutputDevicesAPIEventsEmitterListeners {
  deviceConnected: Array<
    | AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem
    | AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem2
    | AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem3
  >;
}

export interface AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem2 {
  listener(): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface AudioOutputDevicesAPIEventsEmitterListenersDeviceConnectedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface AuthorizationAPICapabilities {
  canGetSessionTransferURL: boolean;
}

export interface AuthorizationAPIEvents {
  _emitter: AuthorizationAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface AuthorizationAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface AuthorizationAPIEventsEmitterListeners {
  update: Array<AuthorizationAPIEventsEmitterListenersUpdateItem>;
}

export interface AuthorizationAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface AuthorizationAPIState {
  isAuthorized: boolean;
  retryAt: null;
  retryAttempt: null;
  token: TokenProviderDesktopToken;
}

export interface AuthorizationPluginAuthCounter {
  _baseTime: number;
  _ceiling: number;
  _curve: string;
  _jitter: boolean;
  getTime(arg0: unknown): unknown;
}

export interface BeforeListChangeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeOnlineDisconnectItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforePlayerLoadItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BEFOREPLAYERLOADItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BEFOREPLAYERLOADItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeProcessRequestItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeProcessRequestItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeSendRequestItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeTrackLoadItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BeforeVolumeChangeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BroadcastStatusUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface BuddyFeedAPIBatchAPI {
  presence2: BuddyFeedAPIBatchAPIPresence2;
  presenceView: BuddyFeedAPIBatchAPIPresenceView;
  pubsub: PubSubAPI;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscription: Set<unknown>;
  unsubscribe(arg0: unknown): Promise<unknown>;
}

export interface BuddyFeedAPIBatchAPIPresence2 {
  builder: RequestBuilder;
  pubsub: PubSubAPI;
  subscribeToBuddyActivity(arg0: unknown, arg1: unknown): unknown;
  unsubscribeFromBuddiesActivity(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface BuddyFeedAPIBatchAPIPresenceView {
  builder: RequestBuilder;
  getBuddyActivity(arg0: unknown): Promise<unknown>;
  getBuddyFeed(): Promise<BuddyFeedAPIBatchAPIPresenceViewBuddyFeed>;
  getBuddyFeedWithSubscribing(arg0: unknown): Promise<unknown>;
}

export interface BuddyFeedAPIBatchAPIPresenceViewBuddyFeed {
  body: BuddyFeedAPIBatchAPIPresenceViewBuddyFeedBody;
  getStatusFamily(): number;
  headers: null;
  metadata: null;
  offline: boolean;
  ok: boolean;
  retries: BuddyFeedAPIBatchAPIPresenceViewBuddyFeedRetries;
  status: number;
  timing: null;
  url: string;
}

export interface BuddyFeedAPIBatchAPIPresenceViewBuddyFeedBody {
  friends: Array<unknown>;
}

export interface BuddyFeedAPIBatchAPIPresenceViewBuddyFeedRetries {
  count: number;
}

export interface BuddyFeedAPIPresence2 {
  builder: RequestBuilder;
  pubsub: PubSubAPI;
  subscribeToBuddyActivity(arg0: unknown, arg1: unknown): unknown;
  unsubscribeFromBuddiesActivity(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface BuddyFeedAPIPresenceView {
  builder: RequestBuilder;
  getBuddyActivity(arg0: unknown): Promise<unknown>;
  getBuddyFeed(): Promise<unknown>;
  getBuddyFeedWithSubscribing(arg0: unknown): Promise<unknown>;
}

export interface CollectionPlatformAPICacheBySet {
  artistban: CollectionPlatformAPICacheBySetArtistban;
  concerts: CollectionPlatformAPICacheBySetConcerts;
  ignoreinrecs: CollectionPlatformAPICacheBySetIgnoreinrecs;
  markedasfinished: CollectionPlatformAPICacheBySetMarkedasfinished;
  mvcdpnotifications: CollectionPlatformAPICacheBySetMvcdpnotifications;
  notinterested: CollectionPlatformAPICacheBySetNotinterested;
  pagematch: CollectionPlatformAPICacheBySetPagematch;
  prerelease: CollectionPlatformAPICacheBySetPrerelease;
}

export interface CollectionPlatformAPICacheBySetArtistban {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetConcerts {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetIgnoreinrecs {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetMarkedasfinished {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetMvcdpnotifications {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetNotinterested {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetPagematch {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPICacheBySetPrerelease {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEvents {
  _aggregatorByCollection2Set: CollectionPlatformAPIEventsAggregatorByCollection2Set;
  _cacheBySet: CollectionPlatformAPICacheBySet;
  _containsCancelFunctionByCollection2Set: Record<string, unknown>;
  _emitter: CollectionPlatformAPIEventsEmitter;
  _subscribeContains(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateItems(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onBatchChanged(arg0: unknown, arg1: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2Set {
  artistban: CollectionPlatformAPIEventsAggregatorByCollection2SetArtistban;
  concerts: CollectionPlatformAPIEventsAggregatorByCollection2SetConcerts;
  ignoreinrecs: CollectionPlatformAPIEventsAggregatorByCollection2SetIgnoreinrecs;
  markedasfinished: CollectionPlatformAPIEventsAggregatorByCollection2SetMarkedasfinished;
  mvcdpnotifications: CollectionPlatformAPIEventsAggregatorByCollection2SetMvcdpnotifications;
  notinterested: CollectionPlatformAPIEventsAggregatorByCollection2SetNotinterested;
  pagematch: CollectionPlatformAPIEventsAggregatorByCollection2SetPagematch;
  prerelease: CollectionPlatformAPIEventsAggregatorByCollection2SetPrerelease;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetArtistban {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetConcerts {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetIgnoreinrecs {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetMarkedasfinished {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetMvcdpnotifications {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetNotinterested {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetPagematch {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsAggregatorByCollection2SetPrerelease {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CollectionPlatformAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: CollectionPlatformAPIEventsEmitterListeners;
  _metaListeners: CollectionPlatformAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface CollectionPlatformAPIEventsEmitterListeners {
  added: Array<
    | CollectionPlatformAPIEventsEmitterListenersAddedItem
    | CollectionPlatformAPIEventsEmitterListenersAddedItem2
  >;
  removed: Array<
    | CollectionPlatformAPIEventsEmitterListenersRemovedItem
    | CollectionPlatformAPIEventsEmitterListenersRemovedItem2
  >;
}

export interface CollectionPlatformAPIEventsEmitterListenersAddedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CollectionPlatformAPIEventsEmitterListenersAddedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CollectionPlatformAPIEventsEmitterListenersRemovedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CollectionPlatformAPIEventsEmitterListenersRemovedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CollectionPlatformAPIEventsEmitterMetaListeners {
  add: CollectionPlatformAPIEventsEmitterMetaListenersAdd;
  remove: CollectionPlatformAPIEventsEmitterMetaListenersAdd;
}

export interface CollectionPlatformAPIEventsEmitterMetaListenersAdd {
  update_item: Array<CollectionPlatformAPIEventsEmitterMetaListenersAddUpdateItemItem>;
}

export interface CollectionPlatformAPIEventsEmitterMetaListenersAddUpdateItemItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CollectionPlatformAPIService {
  add(arg0: unknown, arg1: unknown): unknown;
  addContextItems(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  containsContextItems(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  getContextItems(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  remove(arg0: unknown, arg1: unknown): unknown;
  removeContextItems(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamContainsContextItems(arg0: unknown, arg1: unknown): unknown;
  streamGet(arg0: unknown, arg1: unknown): unknown;
  streamGetContextItems(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ConnectAPICapabilities {
  supportsLocalDiscovery: boolean;
}

export interface ConnectAPIConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface ConnectAPIDeviceManagement {
  checkDeviceId(arg0: unknown): unknown;
  connectServiceClient: ConnectAPIConnectServiceClient;
  logout(arg0: unknown): Promise<unknown>;
  mapIncarnationToLoginType(arg0: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ConnectAPIEvents {
  _emitter: ConnectAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  connectServiceClient: ConnectAPIConnectServiceClient;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ConnectAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ConnectAPIState {
  activeDevice: ConnectAPIStateActiveDevice;
  connectingDevice: null;
  connectionStatus: string;
  devices: Array<ConnectAPIStateActiveDevice>;
}

export interface ConnectAPIStateActiveDevice {
  brandDisplayName: string;
  connectStateId: string;
  currentState: string;
  id: string;
  incarnation: ConnectAPIStateActiveDeviceIncarnation;
  isActive: boolean;
  isConnecting: boolean;
  isDisabled: boolean;
  isGroup: boolean;
  isLocal: boolean;
  isLocalNetwork: boolean;
  isWebApp: boolean;
  isZeroconf: boolean;
  libraryVersion: string;
  license: string;
  logicalPlaybackIdentifier?: unknown;
  losslessSupport: ConnectAPIStateActiveDeviceLosslessSupport;
  modelDisplayName: string;
  name: string;
  statusReason?: unknown;
  supportedMediaTypes: Set<string>;
  supportsDJNarration: boolean;
  supportsLogout: boolean;
  supportsPlaylistMixing: boolean;
  supportsRemoteEqualizer: boolean;
  supportsRemoteNormalization: boolean;
  supportsRemoteSleepTimer: boolean;
  type: string;
  volume: number;
}

export interface ConnectAPIStateActiveDeviceIncarnation {
  available: Array<unknown>;
  preferred?: unknown;
  preferredReason?: unknown;
}

export interface ConnectAPIStateActiveDeviceLosslessSupport {
  deviceSupported: boolean;
  fullySupported: boolean;
  userEligible: boolean;
}

export interface ConnectDeviceManagementAPIConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface ConnectDevicesAPIConnectRestrictor {
  connectRestrictions: ConnectRestrictions;
  updateRestrictedListOfDevices(arg0: unknown): unknown;
}

export interface ConnectDevicesAPIConnectState {
  activeDevice: ConnectAPIStateActiveDevice;
  connectingDevice: null;
  connectionStatus: string;
  devices: Array<ConnectAPIStateActiveDevice>;
}

export interface ConnectDevicesAPIEvents {
  _emitter: ConnectDevicesAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  connectServiceClient: ConnectDevicesAPIEventsConnectServiceClient;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ConnectDevicesAPIEventsConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface ConnectDevicesAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ConnectDiscoveryAPIConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface ConnectRestrictionsRestrictionState {
  isRestricted: boolean;
  reason: null;
}

export interface ConnectTransferAPIConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface ContextualShuffleAPIEvents {
  _emitter: ContextualShuffleAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateContextualShuffleModeCompleteSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateContextualShuffleModeErrorSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateContextualShuffleModeSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateSetting(): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ContextualShuffleAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: ContextualShuffleAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ContextualShuffleAPIEventsEmitterListeners {
  setting_update: Array<ContextualShuffleAPIEventsEmitterListenersSettingUpdateItem>;
  update_complete: Array<ContextualShuffleAPIEventsEmitterListenersUpdateCompleteItem>;
}

export interface ContextualShuffleAPIEventsEmitterListenersSettingUpdateItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface ContextualShuffleAPIEventsEmitterListenersUpdateCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ContextualShuffleAPIPlaybackSettingsClient {
  getDeviceSettings(arg0: unknown, arg1: unknown): unknown;
  getSettings(arg0: unknown, arg1: unknown): unknown;
  getShuffleState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setDeviceSettings(arg0: unknown, arg1: unknown): unknown;
  setDeviceStreamQuality(arg0: unknown, arg1: unknown): unknown;
  setMediaMode(arg0: unknown, arg1: unknown): unknown;
  setSettings(arg0: unknown, arg1: unknown): unknown;
  setShuffleState(arg0: unknown, arg1: unknown): unknown;
  streamDeviceSettingFieldChanges(arg0: unknown, arg1: unknown): unknown;
  streamSettingChanges(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ContributionAPIClient {
  batchCreateContributions(arg0: unknown, arg1: unknown): Promise<unknown>;
  batchDeleteContributions(arg0: unknown, arg1: unknown): Promise<unknown>;
  batchGetContributionCapabilities(arg0: unknown, arg1: unknown): Promise<unknown>;
  batchGetContributions(arg0: unknown, arg1: unknown): Promise<unknown>;
  batchUpdateContributions(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface ContributionAPIEvents {
  _emitter: ContributionAPIEventsEmitter;
  _guardedListeners: Map<
    (() => unknown) | ((arg0: unknown) => unknown),
    (arg0: unknown) => unknown
  >;
  addListener(arg0: unknown, arg1: unknown): unknown;
  emitCreated(arg0: unknown): unknown;
  emitDeleted(arg0: unknown): unknown;
  emitMutation(arg0: unknown): unknown;
  emitUpdated(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
}

export interface ContributionAPIEventsEmitter {
  _emitter: ContributionAPIEventsEmitterEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ContributionAPIEventsEmitterEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: ContributionAPIEventsEmitterEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ContributionAPIEventsEmitterEmitterListeners {
  mutation: Array<
    | ContributionAPIEventsEmitterEmitterListenersMutationItem
    | ContributionAPIEventsEmitterEmitterListenersMutationItem2
    | ContributionAPIEventsEmitterEmitterListenersMutationItem3
  >;
}

export interface ContributionAPIEventsEmitterEmitterListenersMutationItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ContributionAPIEventsEmitterEmitterListenersMutationItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ContributionAPIEventsEmitterEmitterListenersMutationItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ControlMessageAPIDeepLinkSubscription {
  cancel(): unknown;
}

export interface ControlMessageAPIEvents {
  _cosmos: Cosmos;
  _emitter: ControlMessageAPIEventsEmitter;
  _endpoints: Array<string>;
  _numListeners: number;
  _subscriptions: Array<unknown>;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onListenerAdded(arg0: unknown): unknown;
  onListenerRemoved(): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ControlMessageAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: ControlMessageAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ControlMessageAPIEventsEmitterMetaListeners {
  add: ControlMessageAPIEventsEmitterMetaListenersAdd;
  remove: ControlMessageAPIEventsEmitterMetaListenersRemove;
}

export interface ControlMessageAPIEventsEmitterMetaListenersAdd {
  message: Array<ControlMessageAPIEventsEmitterMetaListenersAddMessageItem>;
}

export interface ControlMessageAPIEventsEmitterMetaListenersAddMessageItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ControlMessageAPIEventsEmitterMetaListenersRemove {
  message: Array<ControlMessageAPIEventsEmitterMetaListenersRemoveMessageItem>;
}

export interface ControlMessageAPIEventsEmitterMetaListenersRemoveMessageItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface ControlMessageAPILifecycleClient {
  notifyViewLoaded(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  restart(arg0: unknown, arg1: unknown): unknown;
  shutdown(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ControlMessageAPINavigationClient {
  options: Record<string, unknown>;
  subscribeDeepLink(arg0: unknown, arg1: unknown): unknown;
  subscribeNavigation(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ControlMessageAPINavigationSubscription {
  cancel(): unknown;
}

export interface ControlMessageAPIUpdateUiClient {
  options: Record<string, unknown>;
  setButtonsVisibility(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateMenuState(arg0: unknown, arg1: unknown): unknown;
  updateTitlebarHeight(arg0: unknown, arg1: unknown): unknown;
}

export interface CosmosResolver {
  cancel(): unknown;
  onFailure(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  onSuccess(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  resolve(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  send(): unknown;
}

export interface CurationAPIAvailableSortOrdersItem {
  id: string;
  name: string;
}

export interface CurationAPICache {
  _cache: Map<string, CurationAPICacheCacheValue>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface CurationAPICacheCacheValue {
  expiry: number;
  value: boolean;
}

export interface CurationAPICapabilities {
  canCurateKallax: boolean;
  canFilterOnCurationState: boolean;
  canSort: boolean;
}

export interface CurationAPIEvents {
  _emitter: CurationAPIEventsEmitter;
  _your_library: CurationAPIYourLibrary;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  aggregator: CurationAPIEventsAggregator;
  cache: CurationAPICache;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitOperationComplete(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  emitOperationSync(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateCuratedItems(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onCuratedBatchChanged(arg0: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  streamIsCuratedCancellable: CurationAPIEventsStreamIsCuratedCancellable;
}

export interface CurationAPIEventsAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<string, number>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<string, number>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface CurationAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: CurationAPIEventsEmitterListeners;
  _metaListeners: CurationAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface CurationAPIEventsEmitterListeners {
  operation_complete: Array<
    | CurationAPIEventsEmitterListenersOperationCompleteItem
    | CurationAPIEventsEmitterListenersOperationCompleteItem10
    | CurationAPIEventsEmitterListenersOperationCompleteItem11
    | CurationAPIEventsEmitterListenersOperationCompleteItem12
    | CurationAPIEventsEmitterListenersOperationCompleteItem13
    | CurationAPIEventsEmitterListenersOperationCompleteItem14
    | CurationAPIEventsEmitterListenersOperationCompleteItem15
    | CurationAPIEventsEmitterListenersOperationCompleteItem16
    | CurationAPIEventsEmitterListenersOperationCompleteItem17
    | CurationAPIEventsEmitterListenersOperationCompleteItem18
    | CurationAPIEventsEmitterListenersOperationCompleteItem19
    | CurationAPIEventsEmitterListenersOperationCompleteItem2
    | CurationAPIEventsEmitterListenersOperationCompleteItem3
    | CurationAPIEventsEmitterListenersOperationCompleteItem4
    | CurationAPIEventsEmitterListenersOperationCompleteItem5
    | CurationAPIEventsEmitterListenersOperationCompleteItem6
    | CurationAPIEventsEmitterListenersOperationCompleteItem7
    | CurationAPIEventsEmitterListenersOperationCompleteItem8
    | CurationAPIEventsEmitterListenersOperationCompleteItem9
  >;
  update_curated_item: Array<
    UpdateCuratedItemItem | UpdateCuratedItemItem2 | UpdateCuratedItemItem3 | UpdateCuratedItemItem4
  >;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterListenersOperationCompleteItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface CurationAPIEventsEmitterMetaListeners {
  add: CurationAPIEventsEmitterMetaListenersAdd;
  remove: CurationAPIEventsEmitterMetaListenersAdd;
}

export interface CurationAPIEventsEmitterMetaListenersAdd {
  update_curated_item: Array<UpdateCuratedItemItem5>;
}

export interface CurationAPIEventsStreamIsCuratedCancellable {
  cancel(): unknown;
}

export interface CurationAPIYourLibrary {
  all(arg0: unknown, arg1: unknown): unknown;
  alsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistPlaylists(arg0: unknown, arg1: unknown): unknown;
  getKeys(arg0: unknown, arg1: unknown): unknown;
  isCurated(arg0: unknown, arg1: unknown): unknown;
  movePin(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pin(arg0: unknown, arg1: unknown): unknown;
  setFilterOrder(arg0: unknown, arg1: unknown): unknown;
  streamAll(arg0: unknown, arg1: unknown): unknown;
  streamAlsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamIsCurated(arg0: unknown, arg1: unknown): unknown;
  streamTransferProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unPin(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolEvents {
  emitEvent(arg0: unknown): unknown;
  subscribe(arg0: unknown): unknown;
  subscribers: Array<unknown>;
}

export interface DataPoolTablesValue {
  _data: DataPoolTablesValueData;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  applyOptimisticUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValueLocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  optimisticOverlay: DataPoolTablesValueOptimisticOverlay;
  peek(arg0: unknown): unknown;
  peekBaseValue(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValueSubscriptionBatcher;
}

export interface DataPoolTablesValue10 {
  _data: DataPoolTablesValue10Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue10LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue10SubscriptionBatcher;
}

export interface DataPoolTablesValue10Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue10LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue10SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue10SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue10SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue10SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  description: string;
  images: Array<Record<string, unknown>>;
}

export interface DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue10SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue11 {
  _data: DataPoolTablesValue11Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue11SubscriptionBatcher;
}

export interface DataPoolTablesValue11Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue11SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue12 {
  _data: DataPoolTablesValue12Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue12SubscriptionBatcher;
}

export interface DataPoolTablesValue12Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue12SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue13 {
  _data: DataPoolTablesValue13Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue13SubscriptionBatcher;
}

export interface DataPoolTablesValue13Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue13SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue14 {
  _data: DataPoolTablesValue14Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue14SubscriptionBatcher;
}

export interface DataPoolTablesValue14Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue14SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue15 {
  _data: DataPoolTablesValue15Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue15SubscriptionBatcher;
}

export interface DataPoolTablesValue15Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue15SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue16 {
  _data: DataPoolTablesValue16Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue16SubscriptionBatcher;
}

export interface DataPoolTablesValue16Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue16SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue17 {
  _data: DataPoolTablesValue17Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue17SubscriptionBatcher;
}

export interface DataPoolTablesValue17Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue17SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue18 {
  _data: DataPoolTablesValue18Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue18SubscriptionBatcher;
}

export interface DataPoolTablesValue18Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue18SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue19 {
  _data: DataPoolTablesValue19Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue19SubscriptionBatcher;
}

export interface DataPoolTablesValue19Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue19SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue2 {
  _data: DataPoolTablesValue2Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue2LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue2SubscriptionBatcher;
}

export interface DataPoolTablesValue20 {
  _data: DataPoolTablesValue20Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue20SubscriptionBatcher;
}

export interface DataPoolTablesValue20Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue20SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue21 {
  _data: DataPoolTablesValue21Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue21LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue21SubscriptionBatcher;
}

export interface DataPoolTablesValue21Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue21LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue21SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue22 {
  _data: DataPoolTablesValue22Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue22SubscriptionBatcher;
}

export interface DataPoolTablesValue22Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue22SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue23 {
  _data: DataPoolTablesValue23Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue23SubscriptionBatcher;
}

export interface DataPoolTablesValue23Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue23SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue23SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue23SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue23SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  message: string;
  name: string;
  readonly stack: string;
  toString(): unknown;
}

export interface DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue23SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue24 {
  _data: DataPoolTablesValue24Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue24SubscriptionBatcher;
}

export interface DataPoolTablesValue24Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue24SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue25 {
  _data: DataPoolTablesValue25Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue25LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue25SubscriptionBatcher;
}

export interface DataPoolTablesValue25Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue25LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue25SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue25SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue25SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue25SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  chartPosition?: unknown;
  isVerified: boolean;
  monthlyListeners: string;
  rating?: unknown;
  totalEstablishedUserRelationships: string;
  totalPlays?: unknown;
  verification: Record<string, unknown>;
}

export interface DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue25SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue26 {
  _data: DataPoolTablesValue26Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue26SubscriptionBatcher;
}

export interface DataPoolTablesValue26Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue26SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue27 {
  _data: DataPoolTablesValue27Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue27SubscriptionBatcher;
}

export interface DataPoolTablesValue27Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue27SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue28 {
  _data: DataPoolTablesValue28Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue28SubscriptionBatcher;
}

export interface DataPoolTablesValue28Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue28SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue29 {
  _curationAPI: CurationAPI;
  _subscriptionBatcher: DataPoolTablesValue29SubscriptionBatcher;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue29SubscriptionBatcher {
  activeBatches: Set<
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem2
  >;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<
    string,
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem2
  >;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItem2 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
  >;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  isCurated: boolean;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue29SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue2Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue2LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue2SubscriptionBatcher {
  activeBatches: Set<
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem3
  >;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<
    string,
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem3
  >;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem2
  >;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueLatestValueItem {
  curatedColor?: unknown;
  nineBySixteenCoverImage?: unknown;
  nineBySixteenCoverVideo?: unknown;
  sixteenByNineCoverImage?: unknown;
  squareCoverImage: Record<string, unknown>;
  squareFullBleedImage?: unknown;
  wideFullBleedImage?: unknown;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem3 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue2SubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2 {
  key: string;
  latestValue: Array<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2LatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem>;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2LatestValueItem {
  curatedColor?: unknown;
  nineBySixteenCoverImage?: unknown;
  nineBySixteenCoverVideo?: unknown;
  sixteenByNineCoverImage: Record<string, unknown>;
  squareCoverImage: Record<string, unknown>;
  squareFullBleedImage?: unknown;
  wideFullBleedImage?: unknown;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3 {
  key: string;
  latestValue: Array<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3LatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3SubscribersItem>;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3LatestValueItem {
  curatedColor?: unknown;
  nineBySixteenCoverImage?: unknown;
  nineBySixteenCoverVideo: Record<string, unknown>;
  sixteenByNineCoverImage: Record<string, unknown>;
  squareCoverImage: Record<string, unknown>;
  squareFullBleedImage?: unknown;
  wideFullBleedImage?: unknown;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3SubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue3;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  curatedColor?: unknown;
  nineBySixteenCoverImage?: unknown;
  nineBySixteenCoverVideo?: unknown;
  sixteenByNineCoverImage?: unknown;
  squareCoverImage: Record<string, unknown>;
  squareFullBleedImage?: unknown;
  wideFullBleedImage: Record<string, unknown>;
}

export interface DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue2SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3 {
  _data: DataPoolTablesValue3Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue3LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue3SubscriptionBatcher;
}

export interface DataPoolTablesValue30 {
  _offlineAPI: OfflineAPI;
  _subscriptionBatcher: DataPoolTablesValue30SubscriptionBatcher;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue30SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue30SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(): boolean;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue30SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue30SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
  >;
}

export interface DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  availability: string;
}

export interface DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue30SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue31 {
  _api: ResumptionProgressAPI;
  _subscriptionBatcher: DataPoolTablesValue31SubscriptionBatcher;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue31SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue32 {
  events: DataPoolEvents;
  listMetadataTable: DataPoolTablesValue32ListMetadataTable;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue32ListMetadataTable {
  _data: DataPoolTablesValue32ListMetadataTableData;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue32ListMetadataTableSubscriptionBatcher;
}

export interface DataPoolTablesValue32ListMetadataTableData {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue32ListMetadataTableSubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue33 {
  _data: DataPoolTablesValue33Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue33SubscriptionBatcher;
}

export interface DataPoolTablesValue33Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue33SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue33SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue33SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue33SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
  >;
}

export interface DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  approximateLength: string;
  capabilities: Record<string, unknown>;
  format: string;
  name: string;
}

export interface DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue33SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue34 {
  _playabilityAPI: PlayabilityAPI;
  _subscriptionBatcher: DataPoolTablesValue34SubscriptionBatcher;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue34SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue35 {
  _data: DataPoolTablesValue35Data;
  _feedbackAPI: FeedbackAPI;
  _subscriptionBatcher: DataPoolTablesValue35SubscriptionBatcher;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue35Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue35SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue36 {
  _coordinator: DataPoolTablesValue36Coordinator;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue36Coordinator {
  _events: DataPoolEvents;
  _itemCache: DataPoolTablesValue36CoordinatorItemCache;
  _itemKeysByViewKey: Map<unknown, unknown>;
  _itemListeners: Map<unknown, unknown>;
  _listAPI: ListPlatformAPI;
  _listCache: DataPoolTablesValue36CoordinatorListCache;
  _listListeners: Map<unknown, unknown>;
  _listSubscriptions: Map<unknown, unknown>;
  _rangeSubscriptions: Map<unknown, unknown>;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  deleteItemCache(arg0: unknown, arg1: unknown): unknown;
  findCoveringSubscription(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  getActiveRanges(arg0: unknown): unknown;
  getActiveRangesFromSubscriptions(arg0: unknown, arg1: unknown): unknown;
  getCachedItem(arg0: unknown, arg1: unknown): unknown;
  getIndexedItemKeys(arg0: unknown): unknown;
  getMissingRange(arg0: unknown, arg1: unknown): unknown;
  hasCachedList(arg0: unknown): unknown;
  notify(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  peekItem(arg0: unknown): unknown;
  peekList(arg0: unknown): unknown;
  reconcileCachedItemsForTotalLength(arg0: unknown, arg1: unknown): unknown;
  releaseItemSubscription(arg0: unknown): unknown;
  releaseListSubscription(arg0: unknown): unknown;
  releaseRangeSubscription(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  restartListSubscription(arg0: unknown, arg1: unknown): unknown;
  restartRangeSubscription(arg0: unknown, arg1: unknown): unknown;
  retainExistingSubscription(arg0: unknown, arg1: unknown): unknown;
  retainItemSubscription(arg0: unknown, arg1: unknown): unknown;
  retainListSubscription(arg0: unknown, arg1: unknown): unknown;
  retainRangeSubscription(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setItemCache(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeItem(arg0: unknown, arg1: unknown): unknown;
  subscribeList(arg0: unknown, arg1: unknown): unknown;
  subscribeToListPlatform(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown
  ): unknown;
  updateActiveItemListenersInRangeWithError(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  updateItems(arg0: unknown, arg1: unknown): unknown;
  updateList(arg0: unknown, arg1: unknown): unknown;
  updateListError(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue36CoordinatorItemCache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue36CoordinatorListCache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue37 {
  _coordinator: DataPoolTablesValue36Coordinator;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue38 {
  applyMutation(arg0: unknown): unknown;
  contributionAPI: ContributionAPI;
  data: DataPoolTablesValue38Data;
  events: DataPoolEvents;
  getLocalMutationVersion(arg0: unknown): unknown;
  invalidatedKeys: Set<unknown>;
  localMutationVersionByKey: Map<unknown, unknown>;
  peek(arg0: unknown): unknown;
  publishLocalValue(arg0: unknown, arg1: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue38SubscriptionBatcher;
}

export interface DataPoolTablesValue38Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue38SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue39 {
  contributionAPI: ContributionAPI;
  data: DataPoolTablesValue39Data;
  events: DataPoolEvents;
  getLocalMutationVersion(arg0: unknown): unknown;
  localMutationVersionByKey: Map<unknown, unknown>;
  peek(arg0: unknown): unknown;
  publishLocalValue(arg0: unknown, arg1: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue39SubscriptionBatcher;
}

export interface DataPoolTablesValue39Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue39SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue3Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue3LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue3SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue3SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue3SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem10
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem11
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem5
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem6
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem7
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem8
    | DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem9
  >;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  type: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem10 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem11 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem5 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem6 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem7 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem8 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem9 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue3SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue4 {
  _data: DataPoolTablesValue4Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue4SubscriptionBatcher;
}

export interface DataPoolTablesValue40 {
  contributionAPI: ContributionAPI;
  data: DataPoolTablesValue40Data;
  events: DataPoolEvents;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue40SubscriptionBatcher;
}

export interface DataPoolTablesValue40Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue40SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue41 {
  _listeners: Map<unknown, unknown>;
  _notifyListeners(arg0: unknown, arg1: unknown): unknown;
  _store: Map<unknown, unknown>;
  clear(): unknown;
  deleteKey(arg0: unknown): unknown;
  events: DataPoolEvents;
  getAllKeys(): Array<unknown>;
  getSubscriberCount(arg0: unknown): unknown;
  getTotalSubscribedKeyCount(): number;
  getValueCount(): number;
  hasValue(arg0: unknown): unknown;
  peek(arg0: unknown): unknown;
  setValue(arg0: unknown, arg1: unknown): unknown;
  setValues(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue4Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue4SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue5 {
  _data: DataPoolTablesValue5Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue5LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue5SubscriptionBatcher;
}

export interface DataPoolTablesValue5Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue5LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue5SubscriptionBatcher {
  activeBatches: Set<
    | DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem2
  >;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<
    string,
    | DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem2
  >;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue5SubscriptionBatcherActiveBatchesItem2 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  contentRatings: Array<unknown>;
  duration: Record<string, unknown>;
  formats: Array<number>;
  genres: Array<unknown>;
}

export interface DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue5SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue6 {
  _data: DataPoolTablesValue6Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue6LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue6SubscriptionBatcher;
}

export interface DataPoolTablesValue6Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue6LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue6SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue6SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue6SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3
    | DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4
  >;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2 {
  key: string;
  latestValue: Array<DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<unknown>;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  contentExperience: number;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue6SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue7 {
  _data: DataPoolTablesValue7Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue7SubscriptionBatcher;
}

export interface DataPoolTablesValue7Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue7SubscriptionBatcher {
  activeBatches: Set<unknown>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<unknown, unknown>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue8 {
  _data: DataPoolTablesValue8Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue8SubscriptionBatcher;
}

export interface DataPoolTablesValue8Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue8SubscriptionBatcher {
  activeBatches: Set<DataPoolTablesValue8SubscriptionBatcherActiveBatchesItem>;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<string, DataPoolTablesValue8SubscriptionBatcherActiveBatchesItem>;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue8SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  contributors: Array<Record<string, unknown>>;
  sources: Array<Record<string, unknown>>;
}

export interface DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue8SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValue9 {
  _data: DataPoolTablesValue9Data;
  _debugName: string;
  _metadataExtensionsAPI: MetadataExtensions;
  events: DataPoolEvents;
  extensionKind: number;
  localFilesHandler: DataPoolTablesValue9LocalFilesHandler;
  metadataExtensionOverrideHandler?: unknown;
  peek(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptionBatcher: DataPoolTablesValue9SubscriptionBatcher;
}

export interface DataPoolTablesValue9Data {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValue9LocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValue9SubscriptionBatcher {
  activeBatches: Set<
    | DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem2
  >;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<
    string,
    | DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem2
  >;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue9SubscriptionBatcherActiveBatchesItem2 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  allowedMethods: Array<Record<string, unknown>>;
  defaultMethod: Record<string, unknown>;
  uriToCurate: string;
}

export interface DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValue9SubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueData {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValueLocalFilesHandler {
  canHandle(arg0: unknown): unknown;
  ensureEntryLoaded(arg0: unknown): unknown;
  extensionKind: number;
  getTrait(arg0: unknown): unknown;
  getUnsupportedTrait(arg0: unknown): unknown;
  isSupportedTrait: boolean;
  notifyCallback(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  refreshSubscriptions(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscriptions: Map<unknown, unknown>;
  tracksCache: DataPoolTablesValueLocalFilesHandlerTracksCache;
  traitCache: Map<unknown, unknown>;
  unsubscribeFromRestrictions: null;
}

export interface DataPoolTablesValueLocalFilesHandlerTracksCache {
  activeSubscriptionCount: number;
  addRefreshListener(arg0: unknown): unknown;
  cancelScheduledIdleDetach(): unknown;
  ensureLoaded(): unknown;
  get(arg0: unknown): unknown;
  hasLoadedTracks: boolean;
  idleDetachTimeoutId: null;
  isLoaded(): boolean;
  loadTracks(): Promise<unknown>;
  localFilesAPI: LocalFilesAPI;
  notifyRefreshListeners(): unknown;
  onBecameActive(): unknown;
  pendingRefresh: boolean;
  refreshFromUpdate(): unknown;
  refreshListeners: Set<() => unknown>;
  runLoadLoop(): Promise<unknown>;
  scheduleIdleDetach(): unknown;
  shouldNotifyAfterLoad: boolean;
  startWork(arg0: unknown): unknown;
  subscribe(): unknown;
  tracksByUri: Map<unknown, unknown>;
  unsubscribeFromUpdates: null;
  workPromise: null;
}

export interface DataPoolTablesValueOptimisticOverlay {
  addSubscriber(arg0: unknown, arg1: unknown): unknown;
  applyOptimisticUpdate(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  getEffectiveValue(arg0: unknown, arg1: unknown): unknown;
  nextOptimisticValueId: number;
  notifySubscribers(arg0: unknown, arg1: unknown): unknown;
  notifySubscribersWithBaseValue(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  optimisticEntriesByKey: Map<unknown, unknown>;
  optimisticUpdates: DataPoolTablesValueOptimisticOverlayOptimisticUpdates;
  reconcileOptimisticValue(arg0: unknown, arg1: unknown): unknown;
  reconcileValue(arg0: unknown, arg1: unknown): unknown;
  removeOptimisticValue(arg0: unknown, arg1: unknown): unknown;
  removeSubscriber(arg0: unknown, arg1: unknown): unknown;
  setOptimisticValue(arg0: unknown, arg1: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  subscribersByKey: Map<
    string,
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem10>
    | Set<
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem11
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem12
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem13
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem14
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem15
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem16
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem17
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem18
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem19
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem20
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem21
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem22
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem23
      >
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem2>
    | Set<
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem24
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem25
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem26
      >
    | Set<
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem27
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem28
      >
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem29>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem3>
    | Set<
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem30
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem31
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem32
        | DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem33
      >
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem34>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem4>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem5>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem6>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem7>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem8>
    | Set<DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem9>
  >;
}

export interface DataPoolTablesValueOptimisticOverlayOptimisticUpdates {
  rename: DataPoolTablesValueOptimisticOverlayOptimisticUpdatesRename;
}

export interface DataPoolTablesValueOptimisticOverlayOptimisticUpdatesRename {
  apply(arg0: unknown, arg1: unknown): unknown;
  reconcile(arg0: unknown, arg1: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem10 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem11 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem12 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem13 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem14 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem15 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem16 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem17 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem18 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem19 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem20 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem21 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem22 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem23 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem24 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem25 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem26 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem27 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem28 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem29 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem3 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem30 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem31 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem32 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem33 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem34 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem4 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem5 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem6 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem7 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem8 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueOptimisticOverlaySubscribersByKeyValueItem9 {
  active: boolean;
  callback(arg0: unknown): unknown;
}

export interface DataPoolTablesValueSubscriptionBatcher {
  activeBatches: Set<
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem3
  >;
  batchIntervalMs: number;
  batchSubscribeFn(arg0: unknown, arg1: unknown): unknown;
  batchTimer: null;
  canReplay(arg0: unknown): unknown;
  deleteActiveBatch(arg0: unknown): unknown;
  flushPendingBatch(): unknown;
  pendingBatch: null;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  reusableBatchByKey: Map<
    string,
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem3
  >;
  scheduleBatch(): unknown;
  stopReusingBatch(arg0: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unsubscribeFromBatch(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem>;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueLatestValueItem {
  contentHierarchyParent?: unknown;
  contributors: Array<unknown>;
  description: string;
  name: string;
  type: string;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItem2EntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItem3 {
  acceptValue(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  active: boolean;
  addCallback(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  batchUnsubscribe(): unknown;
  entriesPerKey: Map<
    string,
    DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2
  >;
  flush(arg0: unknown): unknown;
  flushReplayQueue(): unknown;
  getKeys(): Array<string>;
  getSubscriber(arg0: unknown, arg1: unknown): unknown;
  hasEntries(): boolean;
  hasLatestValue(arg0: unknown): unknown;
  isActive(): boolean;
  isBatchSubscriber(arg0: unknown): unknown;
  isUnsubscribed(): boolean;
  notifySubscriber(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  publish(arg0: unknown, arg1: unknown): unknown;
  refresh(arg0: unknown): unknown;
  removeCallback(arg0: unknown, arg1: unknown): unknown;
  replayFlushScheduled: boolean;
  replayLatestValue(arg0: unknown, arg1: unknown): unknown;
  replayQueue: Array<unknown>;
  scheduleReplayFlush(): unknown;
  startSubscription(arg0: unknown): unknown;
  subscriberCount: number;
  subscriptionGeneration: number;
  unsubscribe(): unknown;
  unsubscribed: boolean;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue {
  key: string;
  latestValue: Array<DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem10
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem11
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem12
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem13
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem5
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem6
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem7
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem8
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem9
  >;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2 {
  key: string;
  latestValue: Array<DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2LatestValueItem>;
  latestVersion: number;
  localValueGeneration: number;
  metadata: Record<string, unknown>;
  subscribers: Set<
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem2
    | DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem3
  >;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2LatestValueItem {
  contentHierarchyParent?: unknown;
  contributors: Array<Record<string, unknown>>;
  description: string;
  name: string;
  type: string;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2SubscribersItem3 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue2;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueLatestValueItem {
  contentHierarchyParent: Record<string, unknown>;
  contributors: Array<Record<string, unknown>>;
  description?: unknown;
  name: string;
  type: string;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem10 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem11 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem12 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem13 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem2 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem3 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem4 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem5 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem6 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem7 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem8 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValueSubscribersItem9 {
  active: boolean;
  callback(arg0: unknown): unknown;
  entry: DataPoolTablesValueSubscriptionBatcherActiveBatchesItemEntriesPerKeyValue;
  lastNotifiedVersion: number;
}

export interface DeepLinkAPITracker {
  _sessionId: null;
  _state: PlayerAPIState;
  connectDevicesAPI: ConnectDevicesAPI;
  eventSender: EventSender;
  isPlayingLocally(): boolean;
  logEvent(arg0: unknown): unknown;
  onPlayerStateChange(arg0: unknown, arg1: unknown): unknown;
  playerAPI: PlayerAPI;
  start(arg0: unknown): unknown;
}

export interface DesktopLogsAPIService {
  copyLogsToTempFolder(arg0: unknown, arg1: unknown): unknown;
  createStudioDebugLogsArchive(arg0: unknown, arg1: unknown): unknown;
  openFolder(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface DisplayedCuesChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface DisplayedCuesChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface DisplayedCuesChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface EqualizerAPIPrefs {
  create(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  getAll(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  set(arg0: unknown, arg1: unknown): unknown;
  sub(arg0: unknown, arg1: unknown): unknown;
  subAll(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface EventSenderContextInformation {
  client_id: string;
  client_version_int: number;
  client_version_string: string;
  device_id: string;
  device_manufacturer: string;
  device_model: string;
  installation_id: string;
  os_version: string;
  platform_type: string;
}

export interface EventSenderDroppedEventsTracker {
  getDroppedEventCounters(arg0: unknown): unknown;
  getDroppedEventsCountersPerSequenceId(arg0: unknown): unknown;
  storageManager: EventSenderDroppedEventsTrackerStorageManager;
  updateDroppedEventCount(arg0: unknown, arg1: unknown): unknown;
  updateReportedEventCounters(arg0: unknown): unknown;
}

export interface EventSenderDroppedEventsTrackerStorageManager {
  addItemInDroppedCountersStorage(arg0: unknown, arg1: unknown): unknown;
  addItemInEventsStorage(arg0: unknown, arg1: unknown): unknown;
  canMakeDroppedCountersStorageFull(arg0: unknown): unknown;
  canMakeEventsStorageFull(arg0: unknown): unknown;
  clear(): unknown;
  configureMaxStorageCapacity(arg0: unknown): unknown;
  createStorage(arg0: unknown): unknown;
  currentTotalSizeForDroppedCounters: number;
  currentTotalSizeForEvents: number;
  readonly flushStrategy: EventSenderDroppedEventsTrackerStorageManagerFlushStrategy;
  getItem(arg0: unknown): unknown;
  getItemSizeInBytes(arg0: unknown, arg1: unknown): unknown;
  getKeys(): Array<string>;
  getOrCreateId(arg0: unknown, arg1: unknown): unknown;
  maxStorageCapacityForDroppedCountersInBytes: number;
  maxStorageCapacityForEventsInBytes: number;
  removeItemInDroppedCountersStorage(arg0: unknown): unknown;
  removeItemInEventsStorage(arg0: unknown): unknown;
  setCounterItem(arg0: unknown, arg1: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  setTotalDroppedCountersStorageSizeAtStartup(): unknown;
  setTotalEventStorageSizeAtStartup(): unknown;
  storage: EventSenderDroppedEventsTrackerStorageManagerStorage;
  readonly storageAdapter: EventSenderDroppedEventsTrackerStorageManagerStorageAdapter;
  storageKeyPrefix: string;
  readonly storageType: string;
  updateItemInDroppedCountersStorage(arg0: unknown, arg1: unknown): unknown;
  updateItemInEventsStorage(arg0: unknown, arg1: unknown): unknown;
}

export interface EventSenderDroppedEventsTrackerStorageManagerFlushStrategy {
  interval: number;
  kind: string;
}

export interface EventSenderDroppedEventsTrackerStorageManagerStorage {
  adapter: EventSenderDroppedEventsTrackerStorageManagerStorageAdapter;
  flushStrategy: EventSenderDroppedEventsTrackerStorageManagerFlushStrategy;
  maxCapacityForDroppedInPercentage: number;
  maxCapacityInBytes: number;
}

export interface EventSenderDroppedEventsTrackerStorageManagerStorageAdapter {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  getKeys(): Array<string>;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
}

export interface EventSenderEnvironmentConfig {
  environment: string;
  ownerProvider(): unknown;
}

export interface EventSenderEssLastSent {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface EventSenderEventsManager {
  addEvent(arg0: unknown, arg1: unknown): unknown;
  getEvent(arg0: unknown): unknown;
  getEventKey(arg0: unknown, arg1: unknown): unknown;
  getEvents(arg0: unknown): unknown;
  getEventsKeys(arg0: unknown): unknown;
  getEventsKeysPerSequenceId(arg0: unknown): unknown;
  getGlobalSequenceNumberFromEventKey(arg0: unknown): unknown;
  removeEvents(arg0: unknown): unknown;
  storageManager: EventSenderDroppedEventsTrackerStorageManager;
}

export interface EventSenderFullESS2NALastSent {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface EventSenderInstanceContexts {
  context_application_desktop: EventSenderInstanceContextsContextApplicationDesktop;
  context_client_id: EventSenderInstanceContextsContextClientId;
  context_device_desktop: EventSenderInstanceContextsContextDeviceDesktop;
  context_installation_id: EventSenderInstanceContextsContextClientId;
}

export interface EventSenderInstanceContextsContextApplicationDesktop {
  version_code: number;
  version_string: string;
}

export interface EventSenderInstanceContextsContextClientId {
  value: string;
}

export interface EventSenderInstanceContextsContextDeviceDesktop {
  device_id: string;
  device_manufacturer: string;
  device_model: string;
  os_version: string;
  platform_type: string;
}

export interface EventSenderInternalErrorTracker {
  getErrorCounts(): Map<unknown, unknown>;
  hasErrors(): boolean;
  readCounts(): unknown;
  recordError(arg0: unknown): unknown;
  storageManager: EventSenderDroppedEventsTrackerStorageManager;
  writeCounts(arg0: unknown): unknown;
}

export interface EventSenderSequenceIdProvider {
  getId(arg0: unknown, arg1: unknown): unknown;
  getIdHash(arg0: unknown): unknown;
  installationId: string;
}

export interface EventSenderSequenceNumberProvider {
  commitSequenceNumber(arg0: unknown, arg1: unknown): unknown;
  generateNextEventSequenceNumber(arg0: unknown, arg1: unknown): unknown;
  generateNextGlobalSequenceNumber(): unknown;
  generateNextSequenceNumber(arg0: unknown): unknown;
  getEventsSequenceNumbers(arg0: unknown): unknown;
  getNextSequenceNumber(arg0: unknown): unknown;
  getSequenceNumbersPerSequenceId(arg0: unknown): unknown;
  storageManager: EventSenderDroppedEventsTrackerStorageManager;
}

export interface EventSenderStatsProvider {
  addDroppedEventsCounters(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addDroppedEventsCountersData(arg0: unknown, arg1: unknown): unknown;
  addEventsToESSData(arg0: unknown, arg1: unknown): unknown;
  addLossStatsData(arg0: unknown): unknown;
  getInitialESSData(arg0: unknown): unknown;
  provideEventSenderStats(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface EventSenderUploaders {
  authorized: EventSenderUploadersAuthorized;
  unauthorized: EventSenderUploadersUnauthorized;
}

export interface EventSenderUploadersAuthorized {
  _authorize: boolean;
  _backend: boolean;
  _backoff: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _endpoint: string;
  _listeners: EventSenderUploadersAuthorizedListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _parseUploadResponse(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _suppressPersist: boolean;
  _transport: Transport;
  _uploadBatch(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  lastUpload(arg0: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  shouldBackoff(): boolean;
  upload(arg0: unknown): unknown;
}

export interface EventSenderUploadersAuthorizedListeners {
  upload_failed: Array<EventSenderUploadersAuthorizedListenersUploadFailedItem>;
  upload_request_failed: Array<UploadRequestFailedItem>;
  upload_succeeded: Array<EventSenderUploadersAuthorizedListenersUploadSucceededItem>;
}

export interface EventSenderUploadersAuthorizedListenersUploadFailedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface EventSenderUploadersAuthorizedListenersUploadSucceededItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface EventSenderUploadersUnauthorized {
  _authorize: boolean;
  _backend: boolean;
  _backoff: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _endpoint: string;
  _listeners: EventSenderUploadersAuthorizedListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _parseUploadResponse(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _suppressPersist: boolean;
  _transport: Transport;
  _uploadBatch(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  lastUpload(arg0: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  shouldBackoff(): boolean;
  upload(arg0: unknown): unknown;
}

export interface ExclusiveModeAPIDeviceListItem {
  description: string;
  exclusive: boolean;
  id: string;
  interface: string;
  present: boolean;
}

export interface ExclusiveModeAPIEvents {
  _emitter: ExclusiveModeAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ExclusiveModeAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: ExclusiveModeAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ExclusiveModeAPIEventsEmitterListeners {
  exclusiveModeChanged: Array<ExclusiveModeAPIEventsEmitterListenersExclusiveModeChangedItem>;
  selectedDeviceChanged: Array<ExclusiveModeAPIEventsEmitterListenersSelectedDeviceChangedItem>;
}

export interface ExclusiveModeAPIEventsEmitterListenersExclusiveModeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ExclusiveModeAPIEventsEmitterListenersSelectedDeviceChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ExclusiveModeAPIExclusiveModeService {
  enumerateDevices(arg0: unknown, arg1: unknown): unknown;
  getDevice(arg0: unknown, arg1: unknown): unknown;
  getEnable(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setDevice(arg0: unknown, arg1: unknown): unknown;
  setEnable(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ExternalAccessoryAPICache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface FeatureFlags {
  enableShows: boolean;
}

export interface FeedbackAPICapabilities {
  canBan: boolean;
}

export interface FeedbackAPIClient {
  add(arg0: unknown, arg1: unknown): unknown;
  addUnplayed(arg0: unknown, arg1: unknown): unknown;
  ban(arg0: unknown, arg1: unknown): unknown;
  banGlobal(arg0: unknown, arg1: unknown): unknown;
  banInPlayContext(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  getArtistView(arg0: unknown, arg1: unknown): unknown;
  getBucketSyncStatus(arg0: unknown, arg1: unknown): unknown;
  getTrackList(arg0: unknown, arg1: unknown): unknown;
  getUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  isSnoozed(arg0: unknown, arg1: unknown): unknown;
  offlineArtist(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  playArtist(arg0: unknown, arg1: unknown): unknown;
  playTracks(arg0: unknown, arg1: unknown): unknown;
  remove(arg0: unknown, arg1: unknown): unknown;
  removeOfflineArtist(arg0: unknown, arg1: unknown): unknown;
  removeUnplayed(arg0: unknown, arg1: unknown): unknown;
  snooze(arg0: unknown, arg1: unknown): unknown;
  streamArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  streamArtistView(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamTagsInfo(arg0: unknown, arg1: unknown): unknown;
  streamTrackList(arg0: unknown, arg1: unknown): unknown;
  streamTrackListMetadata(arg0: unknown, arg1: unknown): unknown;
  streamUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unban(arg0: unknown, arg1: unknown): unknown;
  unbanGlobal(arg0: unknown, arg1: unknown): unknown;
  unbanInPlayContext(arg0: unknown, arg1: unknown): unknown;
  unsnooze(arg0: unknown, arg1: unknown): unknown;
}

export interface FeedbackAPIEvents {
  _contextualBanAggregatorByContextUri: Record<string, unknown>;
  _contextualBanCancelFunctionByContextUri: Record<string, unknown>;
  _emitter: FeedbackAPIEventsEmitter;
  _subscribeContextualBans(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateContextualBan(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onBatchChanged(arg0: unknown, arg1: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface FeedbackAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: FeedbackAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface FeedbackAPIEventsEmitterMetaListeners {
  add: FeedbackAPIEventsEmitterMetaListenersAdd;
  remove: FeedbackAPIEventsEmitterMetaListenersAdd;
}

export interface FeedbackAPIEventsEmitterMetaListenersAdd {
  update_contextual_ban: Array<UpdateContextualBanItem>;
}

export interface FocusMainWindowAPIWindowStateClient {
  closeWindow(arg0: unknown, arg1: unknown): unknown;
  focusWindow(arg0: unknown, arg1: unknown): unknown;
  getWindowState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setWindowState(arg0: unknown, arg1: unknown): unknown;
  subscribeWindowState(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface FollowAPICache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface FollowAPIEvents {
  _emitter: FollowAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitOperationComplete(arg0: unknown, arg1: unknown): unknown;
  emitOperationSync(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface FollowAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: FollowAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface FollowAPIEventsEmitterListeners {
  operation: Array<FollowAPIEventsEmitterListenersOperationItem>;
}

export interface FollowAPIEventsEmitterListenersOperationItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ForceVolumeAPIEvents {
  _emitter: ForceVolumeAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ForceVolumeAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: ForceVolumeAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ForceVolumeAPIEventsEmitterListeners {
  forceVolumeChanged: Array<ForceVolumeAPIEventsEmitterListenersForceVolumeChangedItem>;
}

export interface ForceVolumeAPIEventsEmitterListenersForceVolumeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface FragmentFetchErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface HistoryEntriesItem {
  hash: string;
  key: string;
  pathname: string;
  search: string;
  state?: unknown;
}

export interface IIDDesktopWatchdogSubscription {
  cancel(): unknown;
}

export interface IIDDesktopWatchdogWatchdogClient {
  options: Record<string, unknown>;
  ping(arg0: unknown, arg1: unknown): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface InitialUser {
  accountId: string;
  avatarBackgroundColor: number;
  displayName: string;
  images: Array<InitialUserImagesItem>;
  type: string;
  uri: string;
  username: string;
}

export interface InitialUserImagesItem {
  height: number;
  url: string;
  width: number;
}

export interface InPictureChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LeftRemoteSessionItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPICapabilities {
  canFetchAllItems: boolean;
  canFilter: boolean;
  canFilterTracks: boolean;
  canGetTracksByArtistOrAlbum: boolean;
  canMarkEpisodesAsDone: boolean;
  canModifyOffline: boolean;
  canPin: boolean;
  canReverseSort: boolean;
  canSort: boolean;
  canSortTracks: boolean;
  canTextFilterContentsInRealtime: boolean;
}

export interface LibraryAPICollection {
  add(arg0: unknown, arg1: unknown): unknown;
  addUnplayed(arg0: unknown, arg1: unknown): unknown;
  ban(arg0: unknown, arg1: unknown): unknown;
  banGlobal(arg0: unknown, arg1: unknown): unknown;
  banInPlayContext(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  getArtistView(arg0: unknown, arg1: unknown): unknown;
  getBucketSyncStatus(arg0: unknown, arg1: unknown): unknown;
  getTrackList(arg0: unknown, arg1: unknown): unknown;
  getUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  isSnoozed(arg0: unknown, arg1: unknown): unknown;
  offlineArtist(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  playArtist(arg0: unknown, arg1: unknown): unknown;
  playTracks(arg0: unknown, arg1: unknown): unknown;
  remove(arg0: unknown, arg1: unknown): unknown;
  removeOfflineArtist(arg0: unknown, arg1: unknown): unknown;
  removeUnplayed(arg0: unknown, arg1: unknown): unknown;
  snooze(arg0: unknown, arg1: unknown): unknown;
  streamArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  streamArtistView(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamTagsInfo(arg0: unknown, arg1: unknown): unknown;
  streamTrackList(arg0: unknown, arg1: unknown): unknown;
  streamTrackListMetadata(arg0: unknown, arg1: unknown): unknown;
  streamUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unban(arg0: unknown, arg1: unknown): unknown;
  unbanGlobal(arg0: unknown, arg1: unknown): unknown;
  unbanInPlayContext(arg0: unknown, arg1: unknown): unknown;
  unsnooze(arg0: unknown, arg1: unknown): unknown;
}

export interface LibraryAPIEvents {
  _aggregator: LibraryAPIEventsAggregator;
  _artistViewAggregator: LibraryAPIEventsArtistViewAggregator;
  _artistViewSubscriptions: Map<unknown, unknown>;
  _cache: Map<string, boolean>;
  _cancellables: LibraryAPIEventsCancellables;
  _collection: LibraryAPICollection;
  _containsCancellable: LibraryAPIEventsContainsCancellable;
  _emitter: LibraryAPIEventsEmitter;
  _isAuthorsEnabled: boolean;
  _isConcertCampaignsInYourLibraryEnabled: boolean;
  _isVenuesInYourLibraryEnabled: boolean;
  _likedSongsUri: string;
  _numListeners: number;
  _playlist: LibraryAPIEventsPlaylist;
  _your_library: LibraryAPIEventsYourLibrary;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitOperationComplete(arg0: unknown, arg1: unknown): unknown;
  emitOperationSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateItems(arg0: unknown, arg1: unknown): unknown;
  emitUpdatePin(arg0: unknown, arg1: unknown): unknown;
  emitUpdatePinErrorTooManyPins(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onArtistViewBatchChanged(arg0: unknown): Promise<unknown>;
  onBatchChanged(arg0: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeToUpdates(): unknown;
  unsubscribeFromUpdates(): unknown;
}

export interface LibraryAPIEventsAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<string, number>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<string, number>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface LibraryAPIEventsArtistViewAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface LibraryAPIEventsCancellables {
  albums: LibraryAPIEventsCancellablesAlbums;
  artists: LibraryAPIEventsCancellablesArtists;
  authors: LibraryAPIEventsCancellablesAuthors;
  books: LibraryAPIEventsCancellablesBooks;
  episodes: LibraryAPIEventsCancellablesEpisodes;
  events: LibraryAPIEventsCancellablesEvents;
  shows: LibraryAPIEventsCancellablesShows;
  tracks: LibraryAPIEventsCancellablesTracks;
}

export interface LibraryAPIEventsCancellablesAlbums {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesArtists {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesAuthors {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesBooks {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesEpisodes {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesEvents {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesShows {
  cancel(): unknown;
}

export interface LibraryAPIEventsCancellablesTracks {
  cancel(): unknown;
}

export interface LibraryAPIEventsContainsCancellable {
  cancel(): unknown;
}

export interface LibraryAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: LibraryAPIEventsEmitterListeners;
  _metaListeners: LibraryAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface LibraryAPIEventsEmitterListeners {
  operation: Array<LibraryAPIEventsEmitterListenersOperationItem>;
  operation_complete: Array<LibraryAPIEventsEmitterListenersOperationCompleteItem>;
  update: Array<LibraryAPIEventsEmitterListenersUpdateItem>;
  update_item: Array<
    | LibraryAPIEventsEmitterListenersUpdateItemItem
    | LibraryAPIEventsEmitterListenersUpdateItemItem10
    | LibraryAPIEventsEmitterListenersUpdateItemItem11
    | LibraryAPIEventsEmitterListenersUpdateItemItem12
    | LibraryAPIEventsEmitterListenersUpdateItemItem13
    | LibraryAPIEventsEmitterListenersUpdateItemItem14
    | LibraryAPIEventsEmitterListenersUpdateItemItem15
    | LibraryAPIEventsEmitterListenersUpdateItemItem16
    | LibraryAPIEventsEmitterListenersUpdateItemItem17
    | LibraryAPIEventsEmitterListenersUpdateItemItem18
    | LibraryAPIEventsEmitterListenersUpdateItemItem19
    | LibraryAPIEventsEmitterListenersUpdateItemItem2
    | LibraryAPIEventsEmitterListenersUpdateItemItem20
    | LibraryAPIEventsEmitterListenersUpdateItemItem21
    | LibraryAPIEventsEmitterListenersUpdateItemItem22
    | LibraryAPIEventsEmitterListenersUpdateItemItem23
    | LibraryAPIEventsEmitterListenersUpdateItemItem24
    | LibraryAPIEventsEmitterListenersUpdateItemItem25
    | LibraryAPIEventsEmitterListenersUpdateItemItem26
    | LibraryAPIEventsEmitterListenersUpdateItemItem3
    | LibraryAPIEventsEmitterListenersUpdateItemItem4
    | LibraryAPIEventsEmitterListenersUpdateItemItem5
    | LibraryAPIEventsEmitterListenersUpdateItemItem6
    | LibraryAPIEventsEmitterListenersUpdateItemItem7
    | LibraryAPIEventsEmitterListenersUpdateItemItem8
    | LibraryAPIEventsEmitterListenersUpdateItemItem9
  >;
  update_pin: Array<LibraryAPIEventsEmitterListenersUpdatePinItem>;
  update_pin_error: Array<UpdatePinErrorItem>;
}

export interface LibraryAPIEventsEmitterListenersOperationCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsEmitterListenersOperationItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem10 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem11 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem12 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem13 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem14 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem15 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem16 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem17 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem18 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem19 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem20 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem21 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem22 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem23 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem24 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem25 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem26 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem5 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem6 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem7 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem8 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdateItemItem9 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface LibraryAPIEventsEmitterListenersUpdatePinItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsEmitterMetaListeners {
  add: LibraryAPIEventsEmitterMetaListenersAdd;
  remove: LibraryAPIEventsEmitterMetaListenersAdd;
}

export interface LibraryAPIEventsEmitterMetaListenersAdd {
  update: Array<LibraryAPIEventsEmitterMetaListenersAddUpdateItem>;
  update_artist_view: Array<UpdateArtistViewItem>;
  update_item: Array<LibraryAPIEventsEmitterMetaListenersAddUpdateItemItem>;
}

export interface LibraryAPIEventsEmitterMetaListenersAddUpdateItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsEmitterMetaListenersAddUpdateItemItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LibraryAPIEventsPlaylist {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface LibraryAPIEventsYourLibrary {
  all(arg0: unknown, arg1: unknown): unknown;
  alsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistPlaylists(arg0: unknown, arg1: unknown): unknown;
  getKeys(arg0: unknown, arg1: unknown): unknown;
  isCurated(arg0: unknown, arg1: unknown): unknown;
  movePin(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pin(arg0: unknown, arg1: unknown): unknown;
  setFilterOrder(arg0: unknown, arg1: unknown): unknown;
  streamAll(arg0: unknown, arg1: unknown): unknown;
  streamAlsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamIsCurated(arg0: unknown, arg1: unknown): unknown;
  streamTransferProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unPin(arg0: unknown, arg1: unknown): unknown;
}

export interface LibraryAPIPlaylistServiceClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface LibraryAPIStaticallyKnownFilters {
  playlist: LibraryAPIStaticallyKnownFiltersPlaylist;
}

export interface LibraryAPIStaticallyKnownFiltersPlaylist {
  filterId: string;
  sortOrderIds: LibraryAPIStaticallyKnownFiltersPlaylistSortOrderIds;
}

export interface LibraryAPIStaticallyKnownFiltersPlaylistSortOrderIds {
  customSort: string;
}

export interface LibraryAPITracks {
  items: Array<unknown>;
  limit: number;
  offset: number;
  totalLength: number;
  unfilteredTotalLength: number;
}

export interface LicenseRequestCappedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LicenseRequestErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LifecycleAPIClient {
  notifyViewLoaded(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  restart(arg0: unknown, arg1: unknown): unknown;
  shutdown(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface LifecycleAPIShellSwitchState {
  availableShells: Array<unknown>;
  currentShell: string;
}

export interface ListErrorsReachedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ListPlatformAPICapabilities {
  canFetchAllTracks: boolean;
  canFilter: boolean;
  canModifyOffline: boolean;
  canMoveMultipleItems: boolean;
  canSort: boolean;
}

export interface ListPlatformAPIListPlatformFetchAPI {
  _playabilityAPI: PlayabilityAPI;
  _playlistDataClient: ListPlatformAPIListPlatformFetchAPIPlaylistDataClient;
  _updatePlayabilityCache(arg0: unknown): unknown;
  find(arg0: unknown, arg1: unknown): Promise<unknown>;
  getList(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getListContents(arg0: unknown, arg1: unknown): unknown;
  getPlaylistGetRequest(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  onListUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeList(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
}

export interface ListPlatformAPIListPlatformFetchAPIPlaylistDataClient {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ListPlatformAPIListPlatformMutationAPI {
  _playlistAPI: PlaylistAPI;
  _playlistDataClient: ListPlatformAPIListPlatformFetchAPIPlaylistDataClient;
  add(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  move(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  remove(arg0: unknown, arg1: unknown): Promise<unknown>;
  removeAll(arg0: unknown): Promise<unknown>;
}

export interface LocalFilesAPICapabilities {
  canFetchAllTracks: boolean;
  canFilter: boolean;
  canSort: boolean;
}

export interface LocalFilesAPIClient {
  addFolder(arg0: unknown, arg1: unknown): unknown;
  getLocalFilePath(arg0: unknown, arg1: unknown): unknown;
  getLocalFileUri(arg0: unknown, arg1: unknown): unknown;
  getScannerStatus(arg0: unknown, arg1: unknown): unknown;
  getSources(arg0: unknown, arg1: unknown): unknown;
  getTracks(arg0: unknown, arg1: unknown): unknown;
  getTracksByUri(arg0: unknown, arg1: unknown): unknown;
  mutateDefaultSource(arg0: unknown, arg1: unknown): unknown;
  mutateDefaultSources(arg0: unknown, arg1: unknown): unknown;
  notifyDefaultSources(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  removeFolder(arg0: unknown, arg1: unknown): unknown;
  subscribeScannerStatus(arg0: unknown, arg1: unknown): unknown;
  subscribeSources(arg0: unknown, arg1: unknown): unknown;
  subscribeTracks(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface LocalFilesAPIEvents {
  _emitter: LocalFilesAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface LocalFilesAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: LocalFilesAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface LocalFilesAPIEventsEmitterListeners {
  update: Array<LocalFilesAPIEventsEmitterListenersUpdateItem>;
}

export interface LocalFilesAPIEventsEmitterListenersUpdateItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface LocalFilesAPISources {
  defaultSources: Array<LocalFilesAPISourcesDefaultSourcesItem>;
  folders: Array<unknown>;
}

export interface LocalFilesAPISourcesDefaultSourcesItem {
  enabled: boolean;
  id: string;
}

export interface LocalNetSessionClient {
  options: Record<string, unknown>;
  startBleBroadcasting(arg0: unknown, arg1: unknown): unknown;
  startBroadcasting(arg0: unknown, arg1: unknown): unknown;
  startScanning(arg0: unknown, arg1: unknown): unknown;
  stopBleBroadcasting(arg0: unknown, arg1: unknown): unknown;
  stopBroadcasting(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  subNetworkInterfaces(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface LocalStorageAPIEvents {
  _emitter: LocalStorageAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface LocalStorageAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface LocalStorageAPIItemsValue {
  displayName: string;
  filters: Array<LocalStorageAPIItemsValueFiltersItem>;
  key: string;
}

export interface LocalStorageAPIItemsValue2 {
  completed: Record<string, unknown>;
}

export interface LocalStorageAPIItemsValueFiltersItem {
  frequency: number;
  gain: number;
  key: string;
  type: string;
}

export interface LogClientEventItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface LogClientEventItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ManifestResolveFailedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MEMBERSHIPUPGRADEMESSAGEItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsBatchFetcher {
  batchFetcher: null;
  createBatchedFetcher(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  fetch(): Promise<unknown>;
  fetchBatched(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface MetadataExtensionsEvents {
  _emitter: MetadataExtensionsEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface MetadataExtensionsEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: MetadataExtensionsEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface MetadataExtensionsEventsEmitterListeners {
  expire: Array<unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem141 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem142 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem143 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem144 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem145 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem146 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem147 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem148 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem149 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem150 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem151 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem152 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem153 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem154 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem155 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem156 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem157 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem158 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem159 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem160 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem161 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem162 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem163 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem164 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem165 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem166 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem167 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem168 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem169 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsEventsEmitterListenersExpireItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface MetadataExtensionsMetadataServiceClient {
  expire(arg0: unknown, arg1: unknown): unknown;
  fetch(arg0: unknown, arg1: unknown): unknown;
  observe(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  purge(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface MetadataExtensionsPubSubClient {
  addOnNewConnectionID(arg0: unknown, arg1: unknown): unknown;
  addOnPushedMessageForIdent(arg0: unknown, arg1: unknown): unknown;
  addOnPushedMessageForIdentFilter(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface NativeAPIUpdateUiClient {
  options: Record<string, unknown>;
  setButtonsVisibility(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateMenuState(arg0: unknown, arg1: unknown): unknown;
  updateTitlebarHeight(arg0: unknown, arg1: unknown): unknown;
}

export interface OfflineAPICapabilities {
  canDownload(arg0: unknown, arg1: unknown): unknown;
  canRemoteDownload: boolean;
}

export interface OfflineAPIEvents {
  _cache: Map<string, string>;
  _connectivityPolicy: OfflineAPIEventsConnectivityPolicy;
  _emitter: OfflineAPIEventsEmitter;
  _offline: OfflineAPIEventsOffline;
  _productState: OfflineAPIEventsProductState;
  _username: string;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setupCapabilitiesEvents(): unknown;
  setupConnectivityEvents(): unknown;
  setupContextAndItemAvailabilityEvents(): unknown;
  setupContextProgressEvents(): unknown;
  setupErrorEvents(): unknown;
  setupTotalProgressEvents(): unknown;
}

export interface OfflineAPIEventsConnectivityPolicy {
  getRules(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setConnectionType(arg0: unknown, arg1: unknown): unknown;
  setForceOffline(arg0: unknown, arg1: unknown): unknown;
  setRules(arg0: unknown, arg1: unknown): unknown;
  subState(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface OfflineAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: OfflineAPIEventsEmitterListeners;
  _metaListeners: OfflineAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface OfflineAPIEventsEmitterListeners {
  error: Array<OfflineAPIEventsEmitterListenersErrorItem>;
  update_availability: Array<unknown>;
  update_capabilities: Array<unknown>;
  update_context_progress: Array<
    | UpdateContextProgressItem
    | UpdateContextProgressItem10
    | UpdateContextProgressItem11
    | UpdateContextProgressItem12
    | UpdateContextProgressItem13
    | UpdateContextProgressItem14
    | UpdateContextProgressItem15
    | UpdateContextProgressItem16
    | UpdateContextProgressItem17
    | UpdateContextProgressItem18
    | UpdateContextProgressItem19
    | UpdateContextProgressItem2
    | UpdateContextProgressItem20
    | UpdateContextProgressItem21
    | UpdateContextProgressItem22
    | UpdateContextProgressItem23
    | UpdateContextProgressItem24
    | UpdateContextProgressItem25
    | UpdateContextProgressItem26
    | UpdateContextProgressItem27
    | UpdateContextProgressItem28
    | UpdateContextProgressItem29
    | UpdateContextProgressItem3
    | UpdateContextProgressItem30
    | UpdateContextProgressItem31
    | UpdateContextProgressItem32
    | UpdateContextProgressItem33
    | UpdateContextProgressItem34
    | UpdateContextProgressItem35
    | UpdateContextProgressItem36
    | UpdateContextProgressItem37
    | UpdateContextProgressItem38
    | UpdateContextProgressItem39
    | UpdateContextProgressItem4
    | UpdateContextProgressItem40
    | UpdateContextProgressItem41
    | UpdateContextProgressItem42
    | UpdateContextProgressItem43
    | UpdateContextProgressItem44
    | UpdateContextProgressItem45
    | UpdateContextProgressItem46
    | UpdateContextProgressItem47
    | UpdateContextProgressItem48
    | UpdateContextProgressItem49
    | UpdateContextProgressItem5
    | UpdateContextProgressItem50
    | UpdateContextProgressItem51
    | UpdateContextProgressItem52
    | UpdateContextProgressItem53
    | UpdateContextProgressItem54
    | UpdateContextProgressItem55
    | UpdateContextProgressItem56
    | UpdateContextProgressItem57
    | UpdateContextProgressItem58
    | UpdateContextProgressItem59
    | UpdateContextProgressItem6
    | UpdateContextProgressItem60
    | UpdateContextProgressItem61
    | UpdateContextProgressItem62
    | UpdateContextProgressItem63
    | UpdateContextProgressItem64
    | UpdateContextProgressItem7
    | UpdateContextProgressItem8
    | UpdateContextProgressItem9
  >;
  update_total_progress: Array<UpdateTotalProgressItem>;
}

export interface OfflineAPIEventsEmitterListenersErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem10 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem11 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem12 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem13 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem14 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem15 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem16 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem17 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem18 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem19 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem20 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem21 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem22 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem23 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem24 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem25 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem26 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem27 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem28 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem29 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem30 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem31 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem32 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem33 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem34 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem35 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem36 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem37 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem38 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem39 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem40 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem41 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem42 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem43 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem44 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem45 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem46 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem47 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem48 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem49 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem5 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem50 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem51 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem52 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem53 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem54 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem55 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem56 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem57 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem58 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem59 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem6 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem60 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem61 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem62 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem63 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem64 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem65 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem7 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem8 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItem9 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions {
  uri: string;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterListenersUpdateCapabilitiesItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterMetaListeners {
  add: OfflineAPIEventsEmitterMetaListenersAdd;
  remove: OfflineAPIEventsEmitterMetaListenersAdd;
}

export interface OfflineAPIEventsEmitterMetaListenersAdd {
  error: Array<OfflineAPIEventsEmitterMetaListenersAddErrorItem>;
  update_availability: Array<OfflineAPIEventsEmitterMetaListenersAddUpdateAvailabilityItem>;
  update_capabilities: Array<OfflineAPIEventsEmitterMetaListenersAddUpdateCapabilitiesItem>;
  update_connectivity: Array<OfflineAPIEventsEmitterMetaListenersAddUpdateConnectivityItem>;
  update_context_progress: Array<UpdateContextProgressItem65>;
  update_total_progress: Array<UpdateTotalProgressItem2>;
}

export interface OfflineAPIEventsEmitterMetaListenersAddErrorItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterMetaListenersAddUpdateAvailabilityItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterMetaListenersAddUpdateCapabilitiesItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsEmitterMetaListenersAddUpdateConnectivityItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface OfflineAPIEventsOffline {
  addDownload(arg0: unknown, arg1: unknown): unknown;
  bulkRedownloadCancel(arg0: unknown, arg1: unknown): unknown;
  bulkRedownloadPreflight(arg0: unknown, arg1: unknown): unknown;
  bulkRedownloadStart(arg0: unknown, arg1: unknown): unknown;
  getContexts(arg0: unknown, arg1: unknown): unknown;
  getContextsProgress(arg0: unknown, arg1: unknown): unknown;
  getDevices(arg0: unknown, arg1: unknown): unknown;
  getEstimatedStorageIncrease(arg0: unknown, arg1: unknown): unknown;
  getItems(arg0: unknown, arg1: unknown): unknown;
  getListsContainingItem(arg0: unknown, arg1: unknown): unknown;
  getLocalDevice(arg0: unknown, arg1: unknown): unknown;
  getOfflineLicenseInfo(arg0: unknown, arg1: unknown): unknown;
  getOfflinePlaybackStatus(arg0: unknown, arg1: unknown): unknown;
  getTotalProgress(arg0: unknown, arg1: unknown): unknown;
  hasResource(arg0: unknown, arg1: unknown): unknown;
  licenseStatus(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  prepareResource(arg0: unknown, arg1: unknown): unknown;
  removeAllDownloads(arg0: unknown, arg1: unknown): unknown;
  removeDownload(arg0: unknown, arg1: unknown): unknown;
  removeResource(arg0: unknown, arg1: unknown): unknown;
  setOfflinePlaybackAllowed(arg0: unknown, arg1: unknown): unknown;
  subscribeBulkRedownloadProgress(arg0: unknown, arg1: unknown): unknown;
  subscribeContextAdded(arg0: unknown, arg1: unknown): unknown;
  subscribeContexts(arg0: unknown, arg1: unknown): unknown;
  subscribeContextsProgress(arg0: unknown, arg1: unknown): unknown;
  subscribeDevicesWithContext(arg0: unknown, arg1: unknown): unknown;
  subscribeError(arg0: unknown, arg1: unknown): unknown;
  subscribeItems(arg0: unknown, arg1: unknown): unknown;
  subscribeOfflinePlaybackStatus(arg0: unknown, arg1: unknown): unknown;
  subscribeTotalProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface OfflineAPIEventsProductState {
  delOverridesValues(arg0: unknown, arg1: unknown): unknown;
  getValues(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  putOverridesValues(arg0: unknown, arg1: unknown): unknown;
  putValues(arg0: unknown, arg1: unknown): unknown;
  putValuesSync(arg0: unknown, arg1: unknown): unknown;
  subValues(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface OfflineAPIStatistics {
  currentLockedSizeMB: number;
  currentSizeMB: number;
}

export interface OfflineAPIStorage {
  deleteExpiredItems(arg0: unknown, arg1: unknown): unknown;
  deleteItem(arg0: unknown, arg1: unknown): unknown;
  deleteUnlockedItems(arg0: unknown, arg1: unknown): unknown;
  getCacheSizeLimit(arg0: unknown, arg1: unknown): unknown;
  getFileRanges(arg0: unknown, arg1: unknown): unknown;
  getStats(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setCacheSizeLimit(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface OfflineAPIYourLibrary {
  all(arg0: unknown, arg1: unknown): unknown;
  alsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistPlaylists(arg0: unknown, arg1: unknown): unknown;
  getKeys(arg0: unknown, arg1: unknown): unknown;
  isCurated(arg0: unknown, arg1: unknown): unknown;
  movePin(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pin(arg0: unknown, arg1: unknown): unknown;
  setFilterOrder(arg0: unknown, arg1: unknown): unknown;
  streamAll(arg0: unknown, arg1: unknown): unknown;
  streamAlsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamIsCurated(arg0: unknown, arg1: unknown): unknown;
  streamTransferProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unPin(arg0: unknown, arg1: unknown): unknown;
}

export interface OSNotificationsAPIClient {
  getAvailability(arg0: unknown, arg1: unknown): unknown;
  openNotificationsSetting(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  showToast(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlatformData {
  app_platform: string;
  client_capabilities: PlatformDataClientCapabilities;
  client_variant: string;
  event_sender_context_information: EventSenderContextInformation;
  is_developer_mode: boolean;
  os_version: string;
  remote_config_client_id: string;
}

export interface PlatformDataClientCapabilities {
  can_show_system_media_controls: boolean;
}

export interface PlayabilityAPICache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlayabilityAPICollectionClient {
  add(arg0: unknown, arg1: unknown): unknown;
  addUnplayed(arg0: unknown, arg1: unknown): unknown;
  ban(arg0: unknown, arg1: unknown): unknown;
  banGlobal(arg0: unknown, arg1: unknown): unknown;
  banInPlayContext(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  getArtistView(arg0: unknown, arg1: unknown): unknown;
  getBucketSyncStatus(arg0: unknown, arg1: unknown): unknown;
  getTrackList(arg0: unknown, arg1: unknown): unknown;
  getUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  isSnoozed(arg0: unknown, arg1: unknown): unknown;
  offlineArtist(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  playArtist(arg0: unknown, arg1: unknown): unknown;
  playTracks(arg0: unknown, arg1: unknown): unknown;
  remove(arg0: unknown, arg1: unknown): unknown;
  removeOfflineArtist(arg0: unknown, arg1: unknown): unknown;
  removeUnplayed(arg0: unknown, arg1: unknown): unknown;
  snooze(arg0: unknown, arg1: unknown): unknown;
  streamArtistTrackList(arg0: unknown, arg1: unknown): unknown;
  streamArtistView(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamTagsInfo(arg0: unknown, arg1: unknown): unknown;
  streamTrackList(arg0: unknown, arg1: unknown): unknown;
  streamTrackListMetadata(arg0: unknown, arg1: unknown): unknown;
  streamUnplayedEpisodes(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unban(arg0: unknown, arg1: unknown): unknown;
  unbanGlobal(arg0: unknown, arg1: unknown): unknown;
  unbanInPlayContext(arg0: unknown, arg1: unknown): unknown;
  unsnooze(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaybackAPICapabilities {
  canChangeVolume: boolean;
  canGetFiles: boolean;
  canGetPlaybackInfo: boolean;
  puffinEnabled: boolean;
}

export interface PlaybackAPIConnectServiceClient {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaybackAPIEvents {
  _emitter: PlaybackAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PlaybackAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: PlaybackAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PlaybackAPIEventsEmitterListeners {
  muted_changed: Array<
    | PlaybackAPIEventsEmitterListenersMutedChangedItem
    | PlaybackAPIEventsEmitterListenersMutedChangedItem2
  >;
  playback_paused: Array<PlaybackAPIEventsEmitterListenersPlaybackPausedItem>;
  playback_started: Array<PlaybackAPIEventsEmitterListenersPlaybackStartedItem>;
  volume: Array<
    | PlaybackAPIEventsEmitterListenersVolumeItem
    | PlaybackAPIEventsEmitterListenersVolumeItem2
    | PlaybackAPIEventsEmitterListenersVolumeItem3
    | PlaybackAPIEventsEmitterListenersVolumeItem4
  >;
}

export interface PlaybackAPIEventsEmitterListenersMutedChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersMutedChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersPlaybackPausedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersPlaybackStartedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersVolumeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersVolumeItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersVolumeItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIEventsEmitterListenersVolumeItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackAPIInfo {
  advisedBitrate: number;
  audioId: string;
  buffering: boolean;
  codecName: string;
  error: number;
  fileBitrate: number;
  fileId: string;
  fileType: string;
  gainAdjustment: number;
  hasLoudness: boolean;
  lengthMs: bigint;
  loudness: number;
  playbackSpeed: number;
  playing: boolean;
  resolvedContentUrl: string;
  status: number;
  strategy: string;
  targetBitrate: number;
  targetFileAvailable: boolean;
}

export interface PlaybackAPIMuteHelper {
  _isMuted: boolean;
  _playbackAPI: PlaybackAPI;
  _volumeBehindMute: number;
  emitMuted(): unknown;
  isMuted(): boolean;
  mute(): Promise<unknown>;
  onVolumeChange(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  toggleMute(): Promise<unknown>;
  unmute(): Promise<unknown>;
}

export interface PlaybackAPIPlaybackService {
  duck(arg0: unknown, arg1: unknown): unknown;
  getFiles(arg0: unknown, arg1: unknown): unknown;
  getFormats(arg0: unknown, arg1: unknown): unknown;
  getPlaybackInfo(arg0: unknown, arg1: unknown): unknown;
  getRawVolume(arg0: unknown, arg1: unknown): unknown;
  getVolume(arg0: unknown, arg1: unknown): unknown;
  lowerVolume(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  raiseVolume(arg0: unknown, arg1: unknown): unknown;
  setRawVolume(arg0: unknown, arg1: unknown): unknown;
  setVolume(arg0: unknown, arg1: unknown): unknown;
  subBufferUnderrun(arg0: unknown, arg1: unknown): unknown;
  subPlaybackInfo(arg0: unknown, arg1: unknown): unknown;
  subPosition(arg0: unknown, arg1: unknown): unknown;
  subRawVolume(arg0: unknown, arg1: unknown): unknown;
  subVolume(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaybackAPIStorageService {
  deleteExpiredItems(arg0: unknown, arg1: unknown): unknown;
  deleteItem(arg0: unknown, arg1: unknown): unknown;
  deleteUnlockedItems(arg0: unknown, arg1: unknown): unknown;
  getCacheSizeLimit(arg0: unknown, arg1: unknown): unknown;
  getFileRanges(arg0: unknown, arg1: unknown): unknown;
  getStats(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setCacheSizeLimit(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaybackDeviceSourceConnectService {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaybackDeviceSourceCurrentIdentifiers {
  connectStateIdentifier: string;
  localIdentifier: string;
}

export interface PlaybackDeviceSourceSubscribersItem {
  callback(arg0: unknown): Promise<unknown>;
  onError(arg0: unknown): unknown;
}

export interface PlaybackModeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackModeChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackModeChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackQualityChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackSpeedChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackSpeedChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaybackSpeedChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayedThresholdReachedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayedThresholdReachedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayedThresholdReachedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPICapabilities {
  canChangeSpeed: boolean;
  canChangeVolume: boolean;
  canPlayMultipleContextPages: boolean;
  canUseSleepTimer: boolean;
  hasDecoratedQueue: boolean;
  maxNextTracks: number;
}

export interface PlayerAPIContextPlayer {
  addToQueue(arg0: unknown, arg1: unknown): unknown;
  deleteSession(arg0: unknown, arg1: unknown): unknown;
  getError(arg0: unknown, arg1: unknown): unknown;
  getPlayHistory(arg0: unknown, arg1: unknown): unknown;
  getPositionState(arg0: unknown, arg1: unknown): unknown;
  getQueue(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pause(arg0: unknown, arg1: unknown): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  playAsNextInQueue(arg0: unknown, arg1: unknown): unknown;
  playPrepared(arg0: unknown, arg1: unknown): unknown;
  preparePlay(arg0: unknown, arg1: unknown): unknown;
  resume(arg0: unknown, arg1: unknown): unknown;
  seekTo(arg0: unknown, arg1: unknown): unknown;
  setOptions(arg0: unknown, arg1: unknown): unknown;
  setQueue(arg0: unknown, arg1: unknown): unknown;
  setRepeatingContext(arg0: unknown, arg1: unknown): unknown;
  setRepeatingTrack(arg0: unknown, arg1: unknown): unknown;
  setShufflingContext(arg0: unknown, arg1: unknown): unknown;
  setSleepTimer(arg0: unknown, arg1: unknown): unknown;
  signal(arg0: unknown, arg1: unknown): unknown;
  skipNext(arg0: unknown, arg1: unknown): unknown;
  skipPrev(arg0: unknown, arg1: unknown): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateContext(arg0: unknown, arg1: unknown): unknown;
  updateContextPage(arg0: unknown, arg1: unknown): unknown;
  updateContextTrack(arg0: unknown, arg1: unknown): unknown;
  updateViewUri(arg0: unknown, arg1: unknown): unknown;
}

export interface PlayerAPIEvents {
  _client: PlayerAPIContextPlayer;
  _emitter: PlayerAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitCommandCancelledSync(arg0: unknown, arg1: unknown): unknown;
  emitCommandSync(arg0: unknown): unknown;
  emitPauseSync(): unknown;
  emitPlaySync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitQueueActionComplete(arg0: unknown): unknown;
  emitQueueActionSync(arg0: unknown): unknown;
  emitQueueUpdate(arg0: unknown): unknown;
  emitResumeSync(): unknown;
  emitSeekSync(arg0: unknown, arg1: unknown): unknown;
  emitSkipToNextSync(): unknown;
  emitSkipToPreviousSync(): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  isReady(): boolean;
  nextCommandId: number;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PlayerAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: PlayerAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PlayerAPIEventsEmitterListeners {
  action: Array<
    | PlayerAPIEventsEmitterListenersActionItem
    | PlayerAPIEventsEmitterListenersActionItem2
    | PlayerAPIEventsEmitterListenersActionItem3
    | PlayerAPIEventsEmitterListenersActionItem4
    | PlayerAPIEventsEmitterListenersActionItem5
    | PlayerAPIEventsEmitterListenersActionItem6
  >;
  command: Array<PlayerAPIEventsEmitterListenersCommandItem>;
  command_cancelled: Array<PlayerAPIEventsEmitterListenersCommandCancelledItem>;
  error: Array<
    | PlayerAPIEventsEmitterListenersErrorItem
    | PlayerAPIEventsEmitterListenersErrorItem2
    | PlayerAPIEventsEmitterListenersErrorItem3
  >;
  queue_action_complete: Array<QueueActionCompleteItem>;
  queue_update: Array<
    PlayerAPIEventsEmitterListenersQueueUpdateItem | PlayerAPIEventsEmitterListenersQueueUpdateItem2
  >;
  ready: Array<PlayerAPIEventsEmitterListenersReadyItem>;
  update: Array<unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersActionItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersCommandCancelledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersCommandItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersErrorItem {
  listener(): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersErrorItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersErrorItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersQueueUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersQueueUpdateItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersReadyItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem141 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem142 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem143 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem144 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem145 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem146 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem147 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem148 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem149 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem150 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem151 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem152 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem153 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem154 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem155 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem156 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem157 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem158 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem159 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem160 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem161 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem162 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem163 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem164 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem165 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem166 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem167 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem168 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem169 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem170 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem171 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem172 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem173 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem174 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem175 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem176 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem177 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem178 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem179 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem180 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem181 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem182 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem183 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem184 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem185 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem186 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem187 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem188 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem189 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem190 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem191 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem192 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem193 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem194 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem195 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem196 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem197 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem198 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem199 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem200 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem201 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem202 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem203 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem204 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem205 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem206 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem207 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem208 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem209 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem210 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem211 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem212 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem213 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem214 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem215 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem216 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem217 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem218 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem219 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem220 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem221 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem222 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem223 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem224 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem225 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem226 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem227 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem228 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem229 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem230 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem231 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem232 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem233 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem234 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem235 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem236 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem237 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem238 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem239 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem240 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem241 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem242 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem243 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem244 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem245 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem246 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem247 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem248 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem249 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem250 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem251 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem252 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem253 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem254 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem255 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem256 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem4 {
  listener(arg0: unknown): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIEventsEmitterListenersUpdateItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAPIPlaylistPlayServiceClient {
  options: Record<string, unknown>;
  play(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlayerAPIQueue {
  _client: PlayerAPIContextPlayer;
  _events: PlayerAPIEvents;
  _queue: PlayerAPIQueueQueue;
  _queueState: PlayerAPIQueueQueueState;
  addToQueue(arg0: unknown, arg1: unknown): Promise<unknown>;
  clearQueue(): Promise<unknown>;
  convertQueueState(arg0: unknown): unknown;
  createQueueItem(arg0: unknown, arg1: unknown): unknown;
  getInternalQueue(): PlayerAPIQueueQueue;
  getQueue(): PlayerAPIQueueQueueState;
  insertIntoQueue(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  isQueued(arg0: unknown): unknown;
  isSameItem(arg0: unknown, arg1: unknown): unknown;
  markAsQueued(arg0: unknown): unknown;
  removeFromQueue(arg0: unknown): Promise<unknown>;
  reorderQueue(arg0: unknown, arg1: unknown): Promise<unknown>;
  timeoutId: null;
}

export interface PlayerAPIQueueQueue {
  nextTracks: Array<PlayerAPIQueueQueueNextTracksItem>;
  prevTracks: Array<PlayerAPIQueueQueueNextTracksItem>;
  queueRevision: bigint;
  track: PlayerAPIQueueQueueNextTracksItem;
}

export interface PlayerAPIQueueQueueNextTracksItem {
  blocked: Array<unknown>;
  contextTrack: PlayerAPIQueueQueueNextTracksItemContextTrack;
  provider: string;
  removed: Array<unknown>;
}

export interface PlayerAPIQueueQueueNextTracksItemContextTrack {
  metadata: Record<string, unknown>;
  uid: string;
  uri: string;
}

export interface PlayerAPIQueueQueueState {
  current: PlayerAPIQueueQueueStateCurrent;
  nextUp: Array<PlayerAPIQueueQueueStateCurrent>;
  queued: Array<unknown>;
}

export interface PlayerAPIQueueQueueStateCurrent {
  album: PlayerAPIQueueQueueStateCurrentAlbum;
  artists: Array<PlayerAPIQueueQueueStateCurrentArtistsItem>;
  duration: PlayerAPIQueueQueueStateCurrentDuration;
  hasAssociatedVideo: boolean;
  readonly images: Array<Record<string, unknown>>;
  is19PlusOnly: boolean;
  isExplicit: boolean;
  isLocal: boolean;
  mediaType: string;
  metadata: Record<string, string>;
  name: string;
  provider: string;
  type: string;
  uid: string;
  uri: string;
}

export interface PlayerAPIQueueQueueStateCurrentAlbum {
  images: Array<Record<string, unknown>>;
  name: string;
  type: string;
  uri: string;
}

export interface PlayerAPIQueueQueueStateCurrentArtistsItem {
  name: string;
  type: string;
  uri: string;
}

export interface PlayerAPIQueueQueueStateCurrentDuration {
  milliseconds: number;
}

export interface PlayerAPISleepTimerCore {
  _contextPlayer: PlayerAPIContextPlayer;
  _events: PlayerAPIEvents;
  clearSleepTimerTimeout(): unknown;
  handleEndOfTrackSleepTimer(arg0: unknown): unknown;
  handleTimestampSleepTimer(arg0: unknown): unknown;
  monitoredUri: null;
  onStateUpdate(arg0: unknown): unknown;
  SLEEP_TIMER_ORIGIN: PlayerAPISleepTimerCoreSLEEPTIMERORIGIN;
  sleepTimerEnd(): Promise<unknown>;
  timeoutId: null;
}

export interface PlayerAPISleepTimerCoreSLEEPTIMERORIGIN {
  featureIdentifier: string;
}

export interface PlayerAPIState {
  context: PlayerAPIStateContext;
  duration: number;
  format: null;
  hasContext: boolean;
  index: PlayerAPIStateIndex;
  isBuffering: boolean;
  isPaused: boolean;
  item: PlayerAPIQueueQueueStateCurrent;
  mediaPlaybackMode: string;
  nextItems: Array<PlayerAPIQueueQueueStateCurrent>;
  playbackId: string;
  playbackQuality: PlayerAPIStatePlaybackQuality;
  positionAsOfTimestamp: number;
  previousItems: Array<PlayerAPIQueueQueueStateCurrent>;
  repeat: number;
  restrictions: PlayerAPIStateRestrictions;
  sessionId: string;
  shuffle: boolean;
  signals: Array<string>;
  smartShuffle: boolean;
  speed: number;
  speedEsperanto: number;
  timestamp: number;
}

export interface PlayerAPIStateContext {
  metadata: Record<string, string>;
  uri: string;
  url: string;
}

export interface PlayerAPIStateIndex {
  itemIndex: null;
  pageIndex: null;
  pageURI: null;
}

export interface PlayerAPIStatePlaybackQuality {
  bitrateLevel: number;
  hardwareSampleRateHz: number;
  highestAvailableQuality: number;
  isResampled: boolean;
  isRestrictedByHardwareSampleRate: boolean;
  losslessStatus: number;
  playingBitDepth: number;
  playingSampleRateHz: number;
  strategy: number;
  targetBitrateAvailable: boolean;
  targetBitrateLevel: number;
}

export interface PlayerAPIStateRestrictions {
  canPause: boolean;
  canResume: boolean;
  canSeek: boolean;
  canSkipNext: boolean;
  canSkipPrevious: boolean;
  canToggleRepeatContext: boolean;
  canToggleRepeatTrack: boolean;
  canToggleShuffle: boolean;
  canToggleSmartShuffle: boolean;
  disallowAddToQueueReasons: Array<unknown>;
  disallowPausingReasons: Array<string>;
  disallowResumingReasons: Array<unknown>;
  disallowSeekingReasons: Array<unknown>;
  disallowSetQueueReasons: Array<unknown>;
  disallowSettingPlaybackSpeedReasons: Array<string>;
  disallowSignals: Record<string, unknown>;
  disallowSkippingNextReasons: Array<unknown>;
  disallowSkippingPreviousReasons: Array<unknown>;
  disallowSleepTimerClearReasons: Array<string>;
  disallowSleepTimerDurationReasons: Array<unknown>;
  disallowSleepTimerEndOfTrackReasons: Array<unknown>;
  disallowTogglingRepeatContextReasons: Array<unknown>;
  disallowTogglingRepeatTrackReasons: Array<unknown>;
  disallowTogglingShuffleReasons: Array<unknown>;
  disallowTransferringPlaybackReasons: Array<unknown>;
}

export interface PlayerAutoplayFailedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerAutoplayFailedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PLAYERINITIALIZATIONDONEItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface PLAYERINITIALIZATIONDONEItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface PLAYERINITIALIZATIONFAILEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PLAYERINITIALIZATIONFAILEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerPauseFulfilledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayerResumeFulfilledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayHistoryAPICache {
  _cache: Map<string, PlayHistoryAPICacheCacheValue>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlayHistoryAPICacheCacheValue {
  expiry: number;
  value: PlayHistoryAPICacheCacheValueValue;
}

export interface PlayHistoryAPICacheCacheValueValue {
  album: PlayHistoryAPICacheCacheValueValueAlbum;
  artists: Array<Record<string, unknown>>;
  duration: PlayerAPIQueueQueueStateCurrentDuration;
  hasAssociatedVideo: boolean;
  readonly images: Array<Record<string, unknown>>;
  is19PlusOnly: boolean;
  isExplicit: boolean;
  isLocal: boolean;
  mediaType: string;
  name: string;
  provider: null;
  type: string;
  uid: null;
  uri: string;
}

export interface PlayHistoryAPICacheCacheValueValueAlbum {
  images: Array<Record<string, unknown>>;
  name: string;
  type: string;
  uri: string;
}

export interface PlayHistoryAPICapabilities {
  isSupported: boolean;
}

export interface PlayHistoryAPIContents {
  items: Array<PlayHistoryAPICacheCacheValueValue>;
}

export interface PlayHistoryAPIEvents {
  _cache: PlayHistoryAPICache;
  _emitter: PlayHistoryAPIEventsEmitter;
  _includeEpisodeContentRatingsV2: boolean;
  _loader(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _localFilesAPI: LocalFilesAPI;
  _numListeners: number;
  _player: PlayHistoryAPIEventsPlayer;
  _subscriptions: PlayHistoryAPIEventsSubscriptions;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onListenerAdded(): unknown;
  onListenerRemoved(): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  startListening(): unknown;
  stopListening(): unknown;
}

export interface PlayHistoryAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: PlayHistoryAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PlayHistoryAPIEventsEmitterMetaListeners {
  add: LocalFilesAPIEventsEmitterListeners;
  remove: LocalFilesAPIEventsEmitterListeners;
}

export interface PlayHistoryAPIEventsPlayer {
  addToQueue(arg0: unknown, arg1: unknown): unknown;
  deleteSession(arg0: unknown, arg1: unknown): unknown;
  getError(arg0: unknown, arg1: unknown): unknown;
  getPlayHistory(arg0: unknown, arg1: unknown): unknown;
  getPositionState(arg0: unknown, arg1: unknown): unknown;
  getQueue(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pause(arg0: unknown, arg1: unknown): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  playAsNextInQueue(arg0: unknown, arg1: unknown): unknown;
  playPrepared(arg0: unknown, arg1: unknown): unknown;
  preparePlay(arg0: unknown, arg1: unknown): unknown;
  resume(arg0: unknown, arg1: unknown): unknown;
  seekTo(arg0: unknown, arg1: unknown): unknown;
  setOptions(arg0: unknown, arg1: unknown): unknown;
  setQueue(arg0: unknown, arg1: unknown): unknown;
  setRepeatingContext(arg0: unknown, arg1: unknown): unknown;
  setRepeatingTrack(arg0: unknown, arg1: unknown): unknown;
  setShufflingContext(arg0: unknown, arg1: unknown): unknown;
  setSleepTimer(arg0: unknown, arg1: unknown): unknown;
  signal(arg0: unknown, arg1: unknown): unknown;
  skipNext(arg0: unknown, arg1: unknown): unknown;
  skipPrev(arg0: unknown, arg1: unknown): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateContext(arg0: unknown, arg1: unknown): unknown;
  updateContextPage(arg0: unknown, arg1: unknown): unknown;
  updateContextTrack(arg0: unknown, arg1: unknown): unknown;
  updateViewUri(arg0: unknown, arg1: unknown): unknown;
}

export interface PlayHistoryAPIEventsSubscriptions {
  update: null;
}

export interface PlayHistoryAPIPlayer {
  addToQueue(arg0: unknown, arg1: unknown): unknown;
  deleteSession(arg0: unknown, arg1: unknown): unknown;
  getError(arg0: unknown, arg1: unknown): unknown;
  getPlayHistory(arg0: unknown, arg1: unknown): unknown;
  getPositionState(arg0: unknown, arg1: unknown): unknown;
  getQueue(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pause(arg0: unknown, arg1: unknown): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  playAsNextInQueue(arg0: unknown, arg1: unknown): unknown;
  playPrepared(arg0: unknown, arg1: unknown): unknown;
  preparePlay(arg0: unknown, arg1: unknown): unknown;
  resume(arg0: unknown, arg1: unknown): unknown;
  seekTo(arg0: unknown, arg1: unknown): unknown;
  setOptions(arg0: unknown, arg1: unknown): unknown;
  setQueue(arg0: unknown, arg1: unknown): unknown;
  setRepeatingContext(arg0: unknown, arg1: unknown): unknown;
  setRepeatingTrack(arg0: unknown, arg1: unknown): unknown;
  setShufflingContext(arg0: unknown, arg1: unknown): unknown;
  setSleepTimer(arg0: unknown, arg1: unknown): unknown;
  signal(arg0: unknown, arg1: unknown): unknown;
  skipNext(arg0: unknown, arg1: unknown): unknown;
  skipPrev(arg0: unknown, arg1: unknown): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateContext(arg0: unknown, arg1: unknown): unknown;
  updateContextPage(arg0: unknown, arg1: unknown): unknown;
  updateContextTrack(arg0: unknown, arg1: unknown): unknown;
  updateViewUri(arg0: unknown, arg1: unknown): unknown;
}

export interface PlayingProfileChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PLAYINGPROFILECHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface PlayingProfileChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PLAYINGPROFILECHANGEDItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface PlayingProfileChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlayingProfileChangedItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPICapabilities {
  canCopy: boolean;
  canDecorateAddedBy: boolean;
  canFetchAllTracks: boolean;
  canFilter: boolean;
  canModifyOffline: boolean;
  canMoveMultipleItems: boolean;
  canSort: boolean;
  hasUidsGeneratedFromIndicies: boolean;
}

export interface PlaylistAPIEvents {
  _aggregator: PlaylistAPIEventsAggregator;
  _dataClient: PlaylistAPIEventsDataClient;
  _emitter: PlaylistAPIEventsEmitter;
  _subscriptions: Map<
    string,
    | PlaylistAPIEventsSubscriptionsValue
    | PlaylistAPIEventsSubscriptionsValue10
    | PlaylistAPIEventsSubscriptionsValue11
    | PlaylistAPIEventsSubscriptionsValue12
    | PlaylistAPIEventsSubscriptionsValue13
    | PlaylistAPIEventsSubscriptionsValue14
    | PlaylistAPIEventsSubscriptionsValue15
    | PlaylistAPIEventsSubscriptionsValue16
    | PlaylistAPIEventsSubscriptionsValue17
    | PlaylistAPIEventsSubscriptionsValue18
    | PlaylistAPIEventsSubscriptionsValue19
    | PlaylistAPIEventsSubscriptionsValue2
    | PlaylistAPIEventsSubscriptionsValue20
    | PlaylistAPIEventsSubscriptionsValue21
    | PlaylistAPIEventsSubscriptionsValue22
    | PlaylistAPIEventsSubscriptionsValue23
    | PlaylistAPIEventsSubscriptionsValue24
    | PlaylistAPIEventsSubscriptionsValue25
    | PlaylistAPIEventsSubscriptionsValue26
    | PlaylistAPIEventsSubscriptionsValue27
    | PlaylistAPIEventsSubscriptionsValue28
    | PlaylistAPIEventsSubscriptionsValue29
    | PlaylistAPIEventsSubscriptionsValue3
    | PlaylistAPIEventsSubscriptionsValue30
    | PlaylistAPIEventsSubscriptionsValue31
    | PlaylistAPIEventsSubscriptionsValue32
    | PlaylistAPIEventsSubscriptionsValue33
    | PlaylistAPIEventsSubscriptionsValue34
    | PlaylistAPIEventsSubscriptionsValue35
    | PlaylistAPIEventsSubscriptionsValue36
    | PlaylistAPIEventsSubscriptionsValue37
    | PlaylistAPIEventsSubscriptionsValue38
    | PlaylistAPIEventsSubscriptionsValue39
    | PlaylistAPIEventsSubscriptionsValue4
    | PlaylistAPIEventsSubscriptionsValue40
    | PlaylistAPIEventsSubscriptionsValue41
    | PlaylistAPIEventsSubscriptionsValue42
    | PlaylistAPIEventsSubscriptionsValue43
    | PlaylistAPIEventsSubscriptionsValue44
    | PlaylistAPIEventsSubscriptionsValue45
    | PlaylistAPIEventsSubscriptionsValue46
    | PlaylistAPIEventsSubscriptionsValue47
    | PlaylistAPIEventsSubscriptionsValue48
    | PlaylistAPIEventsSubscriptionsValue49
    | PlaylistAPIEventsSubscriptionsValue5
    | PlaylistAPIEventsSubscriptionsValue50
    | PlaylistAPIEventsSubscriptionsValue51
    | PlaylistAPIEventsSubscriptionsValue52
    | PlaylistAPIEventsSubscriptionsValue53
    | PlaylistAPIEventsSubscriptionsValue54
    | PlaylistAPIEventsSubscriptionsValue6
    | PlaylistAPIEventsSubscriptionsValue7
    | PlaylistAPIEventsSubscriptionsValue8
    | PlaylistAPIEventsSubscriptionsValue9
  >;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAddComplete(arg0: unknown): unknown;
  emitAddSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitMoveComplete(arg0: unknown): unknown;
  emitMoveSync(arg0: unknown, arg1: unknown): unknown;
  emitRemoveComplete(arg0: unknown): unknown;
  emitRemoveSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitSendSignalComplete(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitSendSignalSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateComplete(arg0: unknown): unknown;
  emitUpdateSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onBatchChanged(arg0: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PlaylistAPIEventsAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<string, number>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): unknown;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<string, number>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistAPIEventsDataClient {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaylistAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: PlaylistAPIEventsEmitterListeners;
  _metaListeners: PlaylistAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PlaylistAPIEventsEmitterListeners {
  operation_complete: Array<
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem10
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem11
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem12
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem13
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem14
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem15
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem16
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem17
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem18
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem19
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem2
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem20
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem21
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem3
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem4
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem5
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem6
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem7
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem8
    | PlaylistAPIEventsEmitterListenersOperationCompleteItem9
  >;
  update: Array<
    | PlaylistAPIEventsEmitterListenersUpdateItem
    | PlaylistAPIEventsEmitterListenersUpdateItem10
    | PlaylistAPIEventsEmitterListenersUpdateItem11
    | PlaylistAPIEventsEmitterListenersUpdateItem12
    | PlaylistAPIEventsEmitterListenersUpdateItem13
    | PlaylistAPIEventsEmitterListenersUpdateItem14
    | PlaylistAPIEventsEmitterListenersUpdateItem15
    | PlaylistAPIEventsEmitterListenersUpdateItem16
    | PlaylistAPIEventsEmitterListenersUpdateItem17
    | PlaylistAPIEventsEmitterListenersUpdateItem18
    | PlaylistAPIEventsEmitterListenersUpdateItem19
    | PlaylistAPIEventsEmitterListenersUpdateItem2
    | PlaylistAPIEventsEmitterListenersUpdateItem20
    | PlaylistAPIEventsEmitterListenersUpdateItem21
    | PlaylistAPIEventsEmitterListenersUpdateItem22
    | PlaylistAPIEventsEmitterListenersUpdateItem23
    | PlaylistAPIEventsEmitterListenersUpdateItem24
    | PlaylistAPIEventsEmitterListenersUpdateItem25
    | PlaylistAPIEventsEmitterListenersUpdateItem26
    | PlaylistAPIEventsEmitterListenersUpdateItem27
    | PlaylistAPIEventsEmitterListenersUpdateItem28
    | PlaylistAPIEventsEmitterListenersUpdateItem29
    | PlaylistAPIEventsEmitterListenersUpdateItem3
    | PlaylistAPIEventsEmitterListenersUpdateItem30
    | PlaylistAPIEventsEmitterListenersUpdateItem31
    | PlaylistAPIEventsEmitterListenersUpdateItem32
    | PlaylistAPIEventsEmitterListenersUpdateItem33
    | PlaylistAPIEventsEmitterListenersUpdateItem34
    | PlaylistAPIEventsEmitterListenersUpdateItem35
    | PlaylistAPIEventsEmitterListenersUpdateItem36
    | PlaylistAPIEventsEmitterListenersUpdateItem37
    | PlaylistAPIEventsEmitterListenersUpdateItem38
    | PlaylistAPIEventsEmitterListenersUpdateItem39
    | PlaylistAPIEventsEmitterListenersUpdateItem4
    | PlaylistAPIEventsEmitterListenersUpdateItem40
    | PlaylistAPIEventsEmitterListenersUpdateItem41
    | PlaylistAPIEventsEmitterListenersUpdateItem42
    | PlaylistAPIEventsEmitterListenersUpdateItem43
    | PlaylistAPIEventsEmitterListenersUpdateItem44
    | PlaylistAPIEventsEmitterListenersUpdateItem45
    | PlaylistAPIEventsEmitterListenersUpdateItem46
    | PlaylistAPIEventsEmitterListenersUpdateItem47
    | PlaylistAPIEventsEmitterListenersUpdateItem48
    | PlaylistAPIEventsEmitterListenersUpdateItem49
    | PlaylistAPIEventsEmitterListenersUpdateItem5
    | PlaylistAPIEventsEmitterListenersUpdateItem50
    | PlaylistAPIEventsEmitterListenersUpdateItem51
    | PlaylistAPIEventsEmitterListenersUpdateItem52
    | PlaylistAPIEventsEmitterListenersUpdateItem53
    | PlaylistAPIEventsEmitterListenersUpdateItem54
    | PlaylistAPIEventsEmitterListenersUpdateItem55
    | PlaylistAPIEventsEmitterListenersUpdateItem56
    | PlaylistAPIEventsEmitterListenersUpdateItem57
    | PlaylistAPIEventsEmitterListenersUpdateItem58
    | PlaylistAPIEventsEmitterListenersUpdateItem59
    | PlaylistAPIEventsEmitterListenersUpdateItem6
    | PlaylistAPIEventsEmitterListenersUpdateItem60
    | PlaylistAPIEventsEmitterListenersUpdateItem61
    | PlaylistAPIEventsEmitterListenersUpdateItem62
    | PlaylistAPIEventsEmitterListenersUpdateItem63
    | PlaylistAPIEventsEmitterListenersUpdateItem64
    | PlaylistAPIEventsEmitterListenersUpdateItem7
    | PlaylistAPIEventsEmitterListenersUpdateItem8
    | PlaylistAPIEventsEmitterListenersUpdateItem9
  >;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersOperationCompleteItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem10 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem11 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem12 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem13 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem14 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem15 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem16 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem17 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem18 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem19 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem20 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem21 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem22 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem23 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem24 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem25 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem26 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem27 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem28 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem29 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem30 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem31 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem32 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem33 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem34 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem35 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem36 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem37 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem38 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem39 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem40 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem41 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem42 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem43 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem44 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem45 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem46 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem47 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem48 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem49 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem5 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem50 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem51 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem52 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem53 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem54 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem55 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem56 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem57 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem58 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem59 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem6 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem60 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem61 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem62 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem63 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem64 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem7 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem8 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterListenersUpdateItem9 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface PlaylistAPIEventsEmitterMetaListeners {
  add: AuthorizationAPIEventsEmitterListeners;
  remove: AuthorizationAPIEventsEmitterListeners;
}

export interface PlaylistAPIEventsSubscriptionsValue {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue10 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue11 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue12 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue13 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue14 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue15 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue16 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue17 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue18 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue19 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue2 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue20 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue21 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue22 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue23 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue24 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue25 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue26 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue27 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue28 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue29 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue3 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue30 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue31 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue32 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue33 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue34 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue35 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue36 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue37 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue38 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue39 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue4 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue40 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue41 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue42 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue43 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue44 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue45 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue46 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue47 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue48 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue49 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue5 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue50 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue51 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue52 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue53 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue54 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue6 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue7 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue8 {
  cancel(): unknown;
}

export interface PlaylistAPIEventsSubscriptionsValue9 {
  cancel(): unknown;
}

export interface PlaylistAPIPlaylistServiceClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaylistMixingAPIAutomixClient {
  adjustTransitionRecipeForItemSpeeds(arg0: unknown, arg1: unknown): unknown;
  getBeatmatchOptOutTransitionDuration(arg0: unknown, arg1: unknown): unknown;
  getComputedTransitions(arg0: unknown, arg1: unknown): unknown;
  getEqStylesForEqStyleId(arg0: unknown, arg1: unknown): unknown;
  getFilterFxStylesForFilterFxStyleId(arg0: unknown, arg1: unknown): unknown;
  getFxStylesForFxStyleId(arg0: unknown, arg1: unknown): unknown;
  getJogwheelBlocks(arg0: unknown, arg1: unknown): unknown;
  getLoopingBlocks(arg0: unknown, arg1: unknown): unknown;
  getMaxTransitionLength(arg0: unknown, arg1: unknown): unknown;
  getStylesForPresetId(arg0: unknown, arg1: unknown): unknown;
  getVolumeStylesForVolumeStyleId(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface PlaylistMixingAPIPlaylistServiceClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaylistMixingAPIStateAPI {
  _invalidateMixStateCaches(arg0: unknown): Promise<unknown>;
  _metadataExtensionsAPI: MetadataExtensions;
  _metadataService: PlaylistMixingAPIStateAPIMetadataService;
  _playlistApi: PlaylistAPI;
  _sendOwnerSignal(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _sendSignalToMixLens(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  _setSmartReorderLens(arg0: unknown, arg1: unknown): Promise<unknown>;
  _setTunaLens(arg0: unknown, arg1: unknown): Promise<unknown>;
  _updateLensThenInvalidate(arg0: unknown, arg1: unknown): Promise<unknown>;
  emitOptOutSignal(arg0: unknown, arg1: unknown): Promise<unknown>;
  maybeAutoApplyMixingLens(arg0: unknown): Promise<unknown>;
  setAutoMix(arg0: unknown, arg1: unknown): Promise<unknown>;
  setMixState(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface PlaylistMixingAPIStateAPIMetadataService {
  _metadataExtensionsAPI: MetadataExtensions;
  getShouldApplyAutoLens(arg0: unknown): Promise<unknown>;
}

export interface PlaylistMixingAPIStyleAPI {
  _automixClient: PlaylistMixingAPIAutomixClient;
  _eqStylesCache: PlaylistMixingAPIStyleAPIEqStylesCache;
  _eqValueSemantics: Array<PlaylistMixingAPIStyleAPIEqValueSemanticsItem>;
  _filterFxStylesCache: PlaylistMixingAPIStyleAPIFilterFxStylesCache;
  _filterFxValueSemantics: Array<
    | PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem
    | PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2
  >;
  _getValidEnumValues(arg0: unknown): unknown;
  _loopingBlocksCache: PlaylistMixingAPIStyleAPILoopingBlocksCache;
  _prefetchAllStyles(): Promise<unknown>;
  _presetStylesCache: PlaylistMixingAPIStyleAPIPresetStylesCache;
  _volumeStylesCache: PlaylistMixingAPIStyleAPIVolumeStylesCache;
  _volumeValueSemantics: Array<PlaylistMixingAPIStyleAPIVolumeValueSemanticsItem>;
  getEqStylesForEqStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
  getFilterFxStylesForFilterFxStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
  getFxStylesForFxStyleIds(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getLoopingBlocksForLoopingStyleIds(arg0: unknown): Promise<unknown>;
  getStylesForPresetIds(arg0: unknown): Promise<unknown>;
  getVolumeStylesForVolumeStyleIds(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCache {
  _cache: Map<
    number,
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue3
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue4
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue5
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue6
    | PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue7
  >;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValue;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves {
  curves: Array<unknown>;
  maximum: number;
  minimum: number;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue3 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue3Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue3Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue4 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue4Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue4Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue5 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue5Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue5Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue6 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue6Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue6Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue7 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue7Value;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue7Value {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValue {
  highEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  highEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  lowEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  midEqOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves {
  curves: Array<Record<string, unknown>>;
  maximum: number;
  minimum: number;
}

export interface PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle {
  id: number;
}

export interface PlaylistMixingAPIStyleAPIEqValueSemanticsItem {
  base10LogRatio?: unknown;
  kind: number;
  outputUnit: number;
  piecewiseInterpolation: PlaylistMixingAPIStyleAPIEqValueSemanticsItemPiecewiseInterpolation;
  specialCases: Array<
    | PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem
    | PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem2
  >;
}

export interface PlaylistMixingAPIStyleAPIEqValueSemanticsItemPiecewiseInterpolation {
  segments: Array<Record<string, unknown>>;
}

export interface PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem {
  rawRange?: unknown;
  rawValue: number;
  result: Record<string, unknown>;
}

export interface PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem2 {
  rawRange?: unknown;
  rawValue: number;
  result: Record<string, unknown>;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCache {
  _cache: Map<
    number,
    | PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue
    | PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue2
    | PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue3
  >;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValueValue;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue2 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue2Value;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue2Value {
  filterCutoffInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  filterCutoffOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  filterResonanceInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  filterResonanceOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  noiseColorInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  noiseColorOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue3 {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue3Value;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValue3Value {
  filterCutoffInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterCutoffOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterResonanceInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterResonanceOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  noiseColorInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  noiseColorOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIFilterFxStylesCacheCacheValueValue {
  filterCutoffInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterCutoffOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterResonanceInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  filterResonanceOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  noiseColorInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  noiseColorOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValue2ValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem {
  base10LogRatio?: unknown;
  kind: number;
  outputUnit: number;
  piecewiseInterpolation: PlaylistMixingAPIStyleAPIEqValueSemanticsItemPiecewiseInterpolation;
  specialCases: Array<PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem>;
}

export interface PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2 {
  base10LogRatio?: unknown;
  kind: number;
  outputUnit: number;
  piecewiseInterpolation: PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2PiecewiseInterpolation;
  specialCases: Array<PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2SpecialCasesItem>;
}

export interface PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2PiecewiseInterpolation {
  segments: Array<Record<string, unknown>>;
}

export interface PlaylistMixingAPIStyleAPIFilterFxValueSemanticsItem2SpecialCasesItem {
  rawRange: Record<string, unknown>;
  rawValue?: unknown;
  result: Record<string, unknown>;
}

export interface PlaylistMixingAPIStyleAPILoopingBlocksCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPIStyleAPIPresetStylesCache {
  _cache: Map<number, PlaylistMixingAPIStyleAPIPresetStylesCacheCacheValue>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPIStyleAPIPresetStylesCacheCacheValue {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIPresetStylesCacheCacheValueValue;
}

export interface PlaylistMixingAPIStyleAPIPresetStylesCacheCacheValueValue {
  eqStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
  filterFxStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
  fxStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
  jogwheelStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
  loopingStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
  presetId: number;
  volumeStyle: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIVolumeStylesCache {
  _cache: Map<number, PlaylistMixingAPIStyleAPIVolumeStylesCacheCacheValue>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPIStyleAPIVolumeStylesCacheCacheValue {
  expiry: null;
  value: PlaylistMixingAPIStyleAPIVolumeStylesCacheCacheValueValue;
}

export interface PlaylistMixingAPIStyleAPIVolumeStylesCacheCacheValueValue {
  fadeInCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  fadeOutCurves: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueHighEqInCurves;
  style: PlaylistMixingAPIStyleAPIEqStylesCacheCacheValueValueStyle;
}

export interface PlaylistMixingAPIStyleAPIVolumeValueSemanticsItem {
  base10LogRatio: PlaylistMixingAPIStyleAPIVolumeValueSemanticsItemBase10LogRatio;
  kind: number;
  outputUnit: number;
  piecewiseInterpolation?: unknown;
  specialCases: Array<
    | PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem
    | PlaylistMixingAPIStyleAPIEqValueSemanticsItemSpecialCasesItem2
  >;
}

export interface PlaylistMixingAPIStyleAPIVolumeValueSemanticsItemBase10LogRatio {
  outputMultiplier: number;
  rawReference: number;
}

export interface PlaylistMixingAPITransitionAPI {
  _automixClient: PlaylistMixingAPIAutomixClient;
  _autoTransitionCache: PlaylistMixingAPITransitionAPIAutoTransitionCache;
  _batchedFetcher: PlaylistMixingAPITransitionAPIBatchedFetcher;
  _decodeTransitionFromFormatListAttribute(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown,
    arg5: unknown
  ): unknown;
  _fetchOrCache(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _getPlaylistItem(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _getTransitionFromFormatListAttribute(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  _isBackendAutoTransitionEnabled(): unknown;
  _playerAPI: PlayerAPI;
  _playlistApi: PlaylistAPI;
  _playlistItemCache: PlaylistMixingAPITransitionAPIPlaylistItemCache;
  _playlistServiceClient: PlaylistMixingAPIPlaylistServiceClient;
  _previewPlayer: PlaylistMixingAPITransitionAPIPreviewPlayer;
  cleanupTransitionPreview(): Promise<unknown>;
  getAutoTransitionCandidatesForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown
  ): Promise<unknown>;
  getAutoTransitionForTrackPair(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  getBackendAutoTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getBeatmatchOptOutTransitionDuration(): Promise<number>;
  getComposedTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getCustomTransitionForTrackPair(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  getMaxTransitionLength(): Promise<number>;
  getTransitionPreviewProgress(): null;
  getTransitionPreviewState(): PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState;
  invalidateTransitionCache(arg0: unknown): unknown;
  isTransitionPreviewActive(): boolean;
  playTransition(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  playTransitionPreview(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  setTransitionForTrack(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  stopTransitionPreview(): Promise<unknown>;
  subscribeToPreviewState(arg0: unknown): unknown;
}

export interface PlaylistMixingAPITransitionAPIAutoTransitionCache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPITransitionAPIBatchedFetcher {
  _automixClient: PlaylistMixingAPIAutomixClient;
  _fetch(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  _flush(): unknown;
  _pending: null;
  fetch(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  fetchCandidates(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
}

export interface PlaylistMixingAPITransitionAPIPlaylistItemCache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface PlaylistMixingAPITransitionAPIPreviewPlayer {
  _capturePrePreviewState(): unknown;
  _cleanupInProgress: boolean;
  _currentOverlap: null;
  _currentTrackAUri: string;
  _currentTrackBUri: string;
  _handlePlayerStateUpdate(arg0: unknown): unknown;
  _playerAPI: PlayerAPI;
  _playerEventUnsubscribe(): unknown;
  _prepareContext(): Promise<unknown>;
  _prePreviewState: null;
  _previewState: PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState;
  _processPlayerState(arg0: unknown): unknown;
  _resetPreviewState(): unknown;
  _setupPlayerEventListener(): unknown;
  _stateCallbacks: Set<unknown>;
  _stateDebounceTimer: number;
  _stopAndOptionallyResume(arg0: unknown): Promise<unknown>;
  _updateState(arg0: unknown): unknown;
  cleanupTransitionPreview(): Promise<unknown>;
  dispose(): unknown;
  getTransitionPreviewProgress(): null;
  getTransitionPreviewState(): PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState;
  isTransitionPreviewActive(): boolean;
  playTransitionPreview(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown
  ): Promise<unknown>;
  stopTransitionPreview(): Promise<unknown>;
  subscribeToPreviewState(arg0: unknown): unknown;
}

export interface PlaylistMixingAPITransitionAPIPreviewPlayerPreviewState {
  status: string;
}

export interface PlaylistPermissionsAPIClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PlaylistPermissionsAPIEvents {
  _emitter: PlaylistPermissionsAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitOperationComplete(arg0: unknown): unknown;
  emitOperationSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PlaylistPermissionsAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: PlaylistPermissionsAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PlaylistPermissionsAPIEventsEmitterListeners {
  operation_complete: Array<
    | PlaylistPermissionsAPIEventsEmitterListenersOperationCompleteItem
    | PlaylistPermissionsAPIEventsEmitterListenersOperationCompleteItem2
  >;
}

export interface PlaylistPermissionsAPIEventsEmitterListenersOperationCompleteItem {
  listener(arg0: unknown): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface PlaylistPermissionsAPIEventsEmitterListenersOperationCompleteItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PlaylistResyncAPIPlaylistServiceClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PluginConnectionInfoItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PreferredLanguageChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface PrivateSessionAPIScrobble {
  getIncognitoMode(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  putIncognitoMode(arg0: unknown, arg1: unknown): unknown;
  subIncognitoMode(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ProductStateAPICache {
  _cache: Map<string, ProductStateAPICacheCacheValue>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface ProductStateAPICacheCacheValue {
  expiry: number;
  value: Record<string, string>;
}

export interface ProductStateAPIInFlightCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  deleteOnSettle(arg0: unknown, arg1: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface ProductStateAPIProductStateApi {
  delOverridesValues(arg0: unknown, arg1: unknown): unknown;
  getValues(arg0: unknown, arg1: unknown): unknown;
  options: ProductStateAPIProductStateApiOptions;
  putOverridesValues(arg0: unknown, arg1: unknown): unknown;
  putValues(arg0: unknown, arg1: unknown): unknown;
  putValuesSync(arg0: unknown, arg1: unknown): unknown;
  subValues(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ProductStateAPIProductStateApiOptions {
  onResponse(arg0: unknown): unknown;
}

export interface PromptedPlaylistsAPIClient {
  createPromptablePlaylist(arg0: unknown, arg1: unknown): unknown;
  editPromptablePlaylist(arg0: unknown, arg1: unknown): unknown;
  getPromptablePlaylistSuggestions(arg0: unknown, arg1: unknown): unknown;
  refreshPromptablePlaylist(arg0: unknown, arg1: unknown): unknown;
}

export interface PromptedPlaylistsAPIEvents {
  _emitter: PromptedPlaylistsAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PromptedPlaylistsAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PromptedPlaylistsAPIPlaylistDataClient {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PromptedPlaylistsAPIPlaylistServiceClient {
  clearToken(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  copy(arg0: unknown, arg1: unknown): unknown;
  emitItemSignals(arg0: unknown, arg1: unknown): unknown;
  emitSignals(arg0: unknown, arg1: unknown): unknown;
  getMemberLimit(arg0: unknown, arg1: unknown): unknown;
  getMembers(arg0: unknown, arg1: unknown): unknown;
  getOwner(arg0: unknown, arg1: unknown): unknown;
  getPermission(arg0: unknown, arg1: unknown): unknown;
  invalidateRevisions(arg0: unknown, arg1: unknown): unknown;
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  requestLenses(arg0: unknown, arg1: unknown): unknown;
  resync(arg0: unknown, arg1: unknown): unknown;
  setBasePermission(arg0: unknown, arg1: unknown): unknown;
  setMemberPermission(arg0: unknown, arg1: unknown): unknown;
  setOfflineState(arg0: unknown, arg1: unknown): unknown;
  setToken(arg0: unknown, arg1: unknown): unknown;
  subscribeToMembers(arg0: unknown, arg1: unknown): unknown;
  subscribeToPermission(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface PromptedPlaylistsAPISuggestions {
  suggestion: Array<PromptedPlaylistsAPISuggestionsSuggestionItem>;
}

export interface PromptedPlaylistsAPISuggestionsSuggestionItem {
  displayText: string;
  suggestionChild: Array<Record<string, unknown>>;
  suggestionId: string;
}

export interface PubSubAPIEvents {
  _emitter: PubSubAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface PubSubAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface PubSubAPISubscriptionsValue {
  connectionId: string;
  ident: string;
  isPrefix: boolean;
  onMessage(): unknown;
}

export interface PubSubAPISubscriptionsValue2 {
  connectionId: string;
  ident: string;
  isPrefix: boolean;
  onMessage(arg0: unknown): unknown;
}

export interface PubSubAPISubscriptionsValue3 {
  connectionId: string;
  ident: string;
  onMessage(): Promise<unknown>;
}

export interface PubSubAPISubscriptionsValue4 {
  connectionId: string;
  ident: string;
  onMessage(): unknown;
}

export interface PubSubAPISubscriptionsValue5 {
  connectionId: string;
  ident: string;
  onMessage(arg0: unknown): unknown;
}

export interface PubSubAPISubscriptionsValue6 {
  connectionId: string;
  ident: string;
  isPrefix: boolean;
  onCancel(arg0: unknown): Promise<unknown>;
  onMessage(arg0: unknown): unknown;
  onSubscribe(arg0: unknown): Promise<unknown>;
}

export interface PubSubAPISubscriptionsValue7 {
  connectionId: string;
  ident: string;
  isPrefix: boolean;
  onCancel(arg0: unknown): Promise<unknown>;
  onMessage(arg0: unknown): unknown;
  onSubscribe(arg0: unknown): Promise<unknown>;
}

export interface QueueActionCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RecentlyPlayedAPICancellable {
  cancel(): unknown;
}

export interface RecentlyPlayedAPIClient {
  options: Record<string, unknown>;
  stream(arg0: unknown, arg1: unknown): unknown;
  tracks(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface RecentlyPlayedAPIContextsItem {
  attributes: Array<unknown>;
  description: string;
  images: Array<unknown>;
  name: string;
  owner: RecentlyPlayedAPIContextsItemOwner;
  timestampMs: number;
  type: string;
  uri: string;
}

export interface RecentlyPlayedAPIContextsItem2 {
  attributes: Array<unknown>;
  description: string;
  images: Array<RecentlyPlayedAPIContextsItem2ImagesItem>;
  name: string;
  owner: RecentlyPlayedAPIContextsItemOwner;
  timestampMs: number;
  type: string;
  uri: string;
}

export interface RecentlyPlayedAPIContextsItem2ImagesItem {
  label: string;
  url: string;
}

export interface RecentlyPlayedAPIContextsItem3 {
  images: Array<RecentlyPlayedAPIContextsItem2ImagesItem>;
  name: string;
  timestampMs: number;
  type: string;
  uri: string;
}

export interface RecentlyPlayedAPIContextsItem4 {
  artists: Array<RecentlyPlayedAPIContextsItem4ArtistsItem>;
  images: Array<RecentlyPlayedAPIContextsItem2ImagesItem>;
  name: string;
  timestampMs: number;
  type: string;
  uri: string;
}

export interface RecentlyPlayedAPIContextsItem4ArtistsItem {
  name: string;
  uri: string;
}

export interface RecentlyPlayedAPIContextsItemOwner {
  displayName: string;
  uri: string;
}

export interface RecentlyPlayedAPIEvents {
  _emitter: RecentlyPlayedAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface RecentlyPlayedAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: LocalFilesAPIEventsEmitterListeners;
  _metaListeners: RecentlyPlayedAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface RecentlyPlayedAPIEventsEmitterMetaListeners {
  add: LocalFilesAPIEventsEmitterListeners;
  remove: Record<string, unknown>;
}

export interface RecentsAPICapabilities {
  canFilter: boolean;
}

export interface RecentsAPIPlaylistDataClient {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface Registry {
  _map: Map<symbol, unknown>;
  _parents: Array<unknown>;
  _tree: RegistryTree;
  getDependencyTree(): unknown;
  registerFactory(arg0: unknown, arg1: unknown): unknown;
  registerImpl(arg0: unknown, arg1: unknown): unknown;
  registerValue(arg0: unknown, arg1: unknown): unknown;
  resolve(arg0: unknown): unknown;
  resolveImpl(arg0: unknown, arg1: unknown): unknown;
  resolveNoThrow(arg0: unknown): unknown;
  wrap(arg0: unknown, arg1: unknown): unknown;
  wrapImpl(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface RegistryMapValue {
  factory(): unknown;
  instance: VideoContainerManager;
}

export interface RegistryMapValue10 {
  factory(arg0: unknown): unknown;
  instance: AuthorizationAPI;
}

export interface RegistryMapValue11 {
  factory(arg0: unknown): unknown;
  instance: EventSender;
}

export interface RegistryMapValue12 {
  factory(arg0: unknown): unknown;
  instance: TimeKeeper;
}

export interface RegistryMapValue13 {
  factory(arg0: unknown): unknown;
  instance: LocalStorageAPI;
}

export interface RegistryMapValue14 {
  factory(arg0: unknown): unknown;
  instance: AccessTokenRenewalCoordinator;
}

export interface RegistryMapValue15 {
  factory(arg0: unknown): unknown;
  instance: RemoteConfigDebugAPI;
}

export interface RegistryMapValue16 {
  factory(arg0: unknown): unknown;
  instance: ContributionAPI;
}

export interface RegistryMapValue17 {
  factory(arg0: unknown): unknown;
  instance: NotesSharingReminderEligibility;
}

export interface RegistryMapValue18 {
  factory(): unknown;
  instance: DataPool;
}

export interface RegistryMapValue19 {
  instance: RequestBuilder;
}

export interface RegistryMapValue2 {
  instance: Cosmos;
}

export interface RegistryMapValue20 {
  factory(arg0: unknown): unknown;
  instance(arg0: unknown, arg1: unknown): Promise<unknown>;
}

export interface RegistryMapValue21 {
  factory(arg0: unknown): unknown;
  instance(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
}

export interface RegistryMapValue22 {
  factory(arg0: unknown): unknown;
  instance: RecentsAPI;
}

export interface RegistryMapValue23 {
  factory(arg0: unknown): unknown;
  instance: History;
}

export interface RegistryMapValue24 {
  factory(arg0: unknown): unknown;
  instance: UrlDispenserServiceClient;
}

export interface RegistryMapValue25 {
  factory(arg0: unknown): unknown;
  instance: ContextualShuffleAPI;
}

export interface RegistryMapValue26 {
  factory(arg0: unknown): unknown;
  instance: YourLibraryTagsAPI;
}

export interface RegistryMapValue27 {
  factory(arg0: unknown): unknown;
  instance: UpdateAPI;
}

export interface RegistryMapValue28 {
  factory(arg0: unknown): unknown;
  instance: NativeAPI;
}

export interface RegistryMapValue29 {
  factory(arg0: unknown): unknown;
  instance: ZoomAPI;
}

export interface RegistryMapValue3 {
  instance: EsperantoTransport;
}

export interface RegistryMapValue30 {
  factory(arg0: unknown): unknown;
  instance: PubSubAPI;
}

export interface RegistryMapValue31 {
  factory(arg0: unknown): unknown;
  instance: PlaylistResyncAPI;
}

export interface RegistryMapValue32 {
  factory(arg0: unknown): unknown;
  instance: ConnectAPI;
}

export interface RegistryMapValue33 {
  factory(arg0: unknown): unknown;
  instance: ConnectDiscoveryAPI;
}

export interface RegistryMapValue34 {
  factory(arg0: unknown): unknown;
  instance: ConnectTransferAPI;
}

export interface RegistryMapValue35 {
  factory(arg0: unknown): unknown;
  instance: ConnectDeviceManagementAPI;
}

export interface RegistryMapValue36 {
  factory(arg0: unknown): unknown;
  instance: ConnectRestrictions;
}

export interface RegistryMapValue37 {
  factory(arg0: unknown): unknown;
  instance: ConnectRestrictions;
}

export interface RegistryMapValue38 {
  factory(arg0: unknown): unknown;
  instance: ConnectRestrictions;
}

export interface RegistryMapValue39 {
  factory(arg0: unknown): unknown;
  instance: ConnectDevicesAPI;
}

export interface RegistryMapValue4 {
  factory(arg0: unknown): unknown;
  instance: TokenProviderDesktop;
}

export interface RegistryMapValue40 {
  factory(arg0: unknown): unknown;
  instance: MetadataExtensions;
}

export interface RegistryMapValue41 {
  factory(arg0: unknown): unknown;
  instance: SmartShuffleEligibilityAPI;
}

export interface RegistryMapValue42 {
  factory(arg0: unknown): unknown;
  instance: PlayerAPI;
}

export interface RegistryMapValue43 {
  factory(arg0: unknown): unknown;
  instance: StandalonePlayerCoordinatorAPI;
}

export interface RegistryMapValue44 {
  factory(arg0: unknown): unknown;
  instance: ShuffleAPI;
}

export interface RegistryMapValue45 {
  factory(arg0: unknown): unknown;
  instance: PlaybackAPI;
}

export interface RegistryMapValue46 {
  factory(arg0: unknown): unknown;
  instance: AudioOutputDevicesAPI;
}

export interface RegistryMapValue47 {
  factory(arg0: unknown): unknown;
  instance: FocusMainWindowAPI;
}

export interface RegistryMapValue48 {
  factory(arg0: unknown): unknown;
  instance: ExternalAccessoryAPI;
}

export interface RegistryMapValue49 {
  factory(arg0: unknown): unknown;
  instance: PlaybackFiltersAPI;
}

export interface RegistryMapValue5 {
  factory(arg0: unknown): unknown;
  instance: TokenProviderDesktop;
}

export interface RegistryMapValue50 {
  factory(arg0: unknown): unknown;
  instance: OfflineAPI;
}

export interface RegistryMapValue51 {
  instance: string;
}

export interface RegistryMapValue52 {
  factory(arg0: unknown): unknown;
  instance: LibraryAPI;
}

export interface RegistryMapValue53 {
  factory(arg0: unknown): unknown;
  instance: RootlistAPI;
}

export interface RegistryMapValue54 {
  factory(arg0: unknown): unknown;
  instance: PlaylistAPI;
}

export interface RegistryMapValue55 {
  factory(arg0: unknown): unknown;
  instance: PlaylistPermissionsAPI;
}

export interface RegistryMapValue56 {
  factory(arg0: unknown): unknown;
  instance: ListPlatformAPI;
}

export interface RegistryMapValue57 {
  factory(arg0: unknown): unknown;
  instance: CurationAPI;
}

export interface RegistryMapValue58 {
  factory(arg0: unknown): unknown;
  instance: PlayabilityAPI;
}

export interface RegistryMapValue59 {
  factory(arg0: unknown): unknown;
  instance: ShowAPI;
}

export interface RegistryMapValue6 {
  factory(arg0: unknown): unknown;
  instance: UserAPI;
}

export interface RegistryMapValue60 {
  factory(arg0: unknown): unknown;
  instance: AudiobookCappingAPI;
}

export interface RegistryMapValue61 {
  factory(arg0: unknown): unknown;
  instance: ReportAPI;
}

export interface RegistryMapValue62 {
  factory(arg0: unknown): unknown;
  instance: LocalFilesAPI;
}

export interface RegistryMapValue63 {
  factory(arg0: unknown): unknown;
  instance: PlayHistoryAPI;
}

export interface RegistryMapValue64 {
  factory(arg0: unknown): unknown;
  instance: ControlMessageAPI;
}

export interface RegistryMapValue65 {
  factory(arg0: unknown): unknown;
  instance: ClipboardAPI;
}

export interface RegistryMapValue66 {
  factory(arg0: unknown): unknown;
  instance: FollowAPI;
}

export interface RegistryMapValue67 {
  factory(arg0: unknown): unknown;
  instance: PrivateSessionAPI;
}

export interface RegistryMapValue68 {
  factory(arg0: unknown): unknown;
  instance: ResumptionProgressAPI;
}

export interface RegistryMapValue69 {
  factory(arg0: unknown): unknown;
  instance: RecentlyPlayedAPI;
}

export interface RegistryMapValue7 {
  factory(arg0: unknown): unknown;
  instance: ProductStateAPI;
}

export interface RegistryMapValue70 {
  factory(arg0: unknown): unknown;
  instance: AssistedCurationAPI;
}

export interface RegistryMapValue71 {
  factory(): unknown;
  instance: ActionStoreAPI;
}

export interface RegistryMapValue72 {
  factory(arg0: unknown): unknown;
  instance: UserCommentsAPI;
}

export interface RegistryMapValue73 {
  factory(arg0: unknown): unknown;
  instance: SingAlongAPI;
}

export interface RegistryMapValue74 {
  factory(arg0: unknown): unknown;
  instance: CollectionPlatformAPI;
}

export interface RegistryMapValue75 {
  factory(arg0: unknown): unknown;
  instance: PlaybackDeviceSource;
}

export interface RegistryMapValue76 {
  factory(arg0: unknown): unknown;
  instance: EqualizerAPI;
}

export interface RegistryMapValue77 {
  factory(arg0: unknown): unknown;
  instance: BuddyFeedAPI;
}

export interface RegistryMapValue78 {
  factory(arg0: unknown): unknown;
  instance: SettingsAPI;
}

export interface RegistryMapValue79 {
  factory(arg0: unknown): unknown;
  instance: AdManagers;
}

export interface RegistryMapValue8 {
  factory(arg0: unknown): unknown;
  instance: AuthorizationPlugin;
}

export interface RegistryMapValue80 {
  factory(arg0: unknown): unknown;
  instance: VideoAPI;
}

export interface RegistryMapValue81 {
  instance: IID_DesktopWatchdog;
}

export interface RegistryMapValue82 {
  factory(arg0: unknown): unknown;
  instance: SocialConnectAPI;
}

export interface RegistryMapValue83 {
  factory(arg0: unknown): unknown;
  instance: LifecycleAPI;
}

export interface RegistryMapValue84 {
  factory(arg0: unknown): unknown;
  instance: OSNotificationsAPI;
}

export interface RegistryMapValue85 {
  factory(arg0: unknown): unknown;
  instance: PlaylistMixingAPI;
}

export interface RegistryMapValue86 {
  instance: MidiAPI;
}

export interface RegistryMapValue87 {
  factory(arg0: unknown): unknown;
  instance: FeedbackAPI;
}

export interface RegistryMapValue88 {
  factory(arg0: unknown): unknown;
  instance: DeepLinkAPI;
}

export interface RegistryMapValue89 {
  factory(arg0: unknown): unknown;
  instance: DesktopLogsAPI;
}

export interface RegistryMapValue9 {
  factory(arg0: unknown): Promise<unknown>;
  instance: Transport;
}

export interface RegistryMapValue90 {
  factory(arg0: unknown): unknown;
  instance: ExclusiveModeAPI;
}

export interface RegistryMapValue91 {
  factory(arg0: unknown): unknown;
  instance: ForceVolumeAPI;
}

export interface RegistryMapValue92 {
  factory(arg0: unknown): unknown;
  instance: PromptedPlaylistsAPI;
}

export interface RegistryMapValue93 {
  factory(arg0: unknown): unknown;
  instance: SocialPromptingAPI;
}

export interface RegistryMapValue94 {
  factory(arg0: unknown): unknown;
  instance: SuperConnectAPI;
}

export interface RegistryMapValue95 {
  factory(arg0: unknown): unknown;
  instance: StudioInstallerAPI;
}

export interface RegistryMapValue96 {
  factory(arg0: unknown): unknown;
  instance: SandboxSetupAPI;
}

export interface RegistryMapValue97 {
  factory(): unknown;
  instance: AgentTimelineAPI;
}

export interface RegistryMapValue98 {
  factory(): unknown;
  instance: PermissionAPI;
}

export interface RegistryTree {
  addChild(): unknown;
  getChildren(): Array<unknown>;
  getKey(): unknown;
  getNodes(): Array<unknown>;
  getParents(): Array<unknown>;
  getValue(): unknown;
  isRoot(): boolean;
  removeChild(): unknown;
}

export interface RemoteConfigDebugAPIClearOverridesEffect {
  reloadRequired: boolean;
  restartRequired: boolean;
}

export interface RemoteConfigDebugAPIClient {
  clearOverrides(arg0: unknown, arg1: unknown): unknown;
  getConfiguration(arg0: unknown, arg1: unknown): unknown;
  getOverrides(arg0: unknown, arg1: unknown): unknown;
  getProperties(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setOverride(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface RemoteConfigDebugAPIDefinitionsItem {
  default: boolean;
  description: string;
  name: string;
  type: string;
}

export interface RemoteConfigDebugAPIDefinitionsItem2 {
  default: number;
  description: string;
  lower: number;
  name: string;
  type: string;
  upper: number;
}

export interface RemoteConfigDebugAPIDefinitionsItem3 {
  default: string;
  description: string;
  name: string;
  type: string;
  values: Array<string>;
}

export interface RemoteConfigDebugAPIEvents {
  _emitter: RemoteConfigDebugAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface RemoteConfigDebugAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: AuthorizationAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface RemoteConfigDebugAPILocalConfiguration {
  accessListeners: Set<() => unknown>;
  getValue(arg0: unknown): unknown;
  toBuilder(): unknown;
  toJSON(): unknown;
  values: Map<string, boolean | number | Record<string, number> | string>;
}

export interface RemoteConfigDebugAPIOverrides {
  accessListeners: Set<unknown>;
  getValue(arg0: unknown): unknown;
  toBuilder(): unknown;
  toJSON(): unknown;
  values: Map<string, boolean | string>;
}

export interface RemoteConfigDebugAPIPropertiesItem {
  description: string;
  localValue: boolean;
  name: string;
  remoteValue: boolean;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItemSpec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem10 {
  component: string;
  localValue: string;
  name: string;
  remoteValue: string;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem3Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem2 {
  description: string;
  localValue: number;
  name: string;
  remoteValue: number;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem2Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem2Spec {
  defaultValue: number;
  lower: number;
  upper: number;
}

export interface RemoteConfigDebugAPIPropertiesItem3 {
  description: string;
  localValue: string;
  name: string;
  remoteValue: string;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem3Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem3Spec {
  defaultValue: string;
  values: Array<string>;
}

export interface RemoteConfigDebugAPIPropertiesItem4 {
  description: string;
  localValue: boolean;
  name: string;
  remoteValue: string;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem3Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem5 {
  component: string;
  localValue: null;
  name: string;
  remoteValue: null;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItemSpec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem6 {
  component: string;
  localValue: null;
  name: string;
  remoteValue: null;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem2Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem7 {
  component: string;
  localValue: boolean;
  name: string;
  remoteValue: boolean;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItemSpec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem8 {
  component: string;
  localValue: number;
  name: string;
  remoteValue: number;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem2Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItem9 {
  component: string;
  localValue: null;
  name: string;
  remoteValue: null;
  source: string;
  spec: RemoteConfigDebugAPIPropertiesItem3Spec;
  type: string;
}

export interface RemoteConfigDebugAPIPropertiesItemSpec {
  defaultValue: boolean;
}

export interface RemoteConfiguration {
  accessListeners: Set<() => unknown>;
  getValue(arg0: unknown): unknown;
  toBuilder(): unknown;
  toJSON(): unknown;
  values: Map<string, boolean | number | Record<string, number> | string>;
}

export interface RemoteConfigurationWithLocalOverrides {
  accessListeners: Set<() => unknown>;
  getValue(arg0: unknown): unknown;
  toBuilder(): unknown;
  toJSON(): unknown;
  values: Map<string, boolean | number | Record<string, number> | string>;
}

export interface RepeatModeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportAPIProductState {
  delOverridesValues(arg0: unknown, arg1: unknown): unknown;
  getValues(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  putOverridesValues(arg0: unknown, arg1: unknown): unknown;
  putValues(arg0: unknown, arg1: unknown): unknown;
  putValuesSync(arg0: unknown, arg1: unknown): unknown;
  subValues(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ReportingCreativeViewItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportingCreativeViewItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportingFirstQuartileItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportingFirstQuartileItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportingThirdQuartileItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ReportingThirdQuartileItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ResumeEpisodeLinkItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ResumptionProgressAPICache {
  _cache: Map<unknown, unknown>;
  _ttl: number;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): number;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface ResumptionProgressAPIClient {
  getAllDetails(arg0: unknown, arg1: unknown): unknown;
  getDetails(arg0: unknown, arg1: unknown): unknown;
  getProgress(arg0: unknown, arg1: unknown): unknown;
  getResumePoint(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  markAsFinished(arg0: unknown, arg1: unknown): unknown;
  markAsNotStarted(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subDetails(arg0: unknown, arg1: unknown): unknown;
  subProgress(arg0: unknown, arg1: unknown): unknown;
  subResumePoint(arg0: unknown, arg1: unknown): unknown;
  subState(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface RootlistAPICapabilities {
  canFilter: boolean;
  canModifyOffline: boolean;
  canSort: boolean;
}

export interface RootlistAPIContents {
  addedAt: RootlistAPIContentsAddedAt;
  items: Array<
    | RootlistAPIContentsItemsItem
    | RootlistAPIContentsItemsItem2
    | RootlistAPIContentsItemsItem3
    | RootlistAPIContentsItemsItem4
    | RootlistAPIContentsItemsItem5
  >;
  name: string;
  totalItemCount: number;
  type: string;
  uri: string;
}

export interface RootlistAPIContentsAddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItem {
  acceptsItemTypes?: unknown;
  addedAt: RootlistAPIContentsItemsItemAddedAt;
  appliedLenses: Array<unknown>;
  autoLenses?: unknown;
  availableSignals: Array<unknown>;
  canAdd: boolean;
  canEditItems: boolean;
  canEditMetadata: boolean;
  canMixPlaylist: boolean;
  canPlay: null;
  canRemove: boolean;
  canReportAnnotationAbuse: boolean;
  collaborators: RootlistAPIContentsItemsItemCollaborators;
  description: string;
  duration: null;
  dynamicColors: null;
  formatListData: RootlistAPIContentsItemsItemFormatListData;
  hasDateAdded: boolean;
  hasEpisodes: null;
  hasMusicVideos: null;
  hasPodcastChapters: boolean;
  hasSpotifyAudiobooks: boolean;
  hasSpotifyTracks: null;
  images: Array<unknown>;
  isLoaded: boolean;
  isOwnedBySelf: boolean;
  isPublished: boolean;
  isRootlistable: boolean;
  isSaved: boolean;
  madeFor: null;
  name: string;
  owner: RootlistAPIContentsItemsItemOwner;
  permissions: null;
  totalLength: number;
  totalLikes: null;
  type: string;
  unfilteredTotalLength: number;
  uri: string;
  watchFeedEntityEntryPoint?: unknown;
}

export interface RootlistAPIContentsItemsItem2 {
  acceptsItemTypes?: unknown;
  addedAt: RootlistAPIContentsItemsItem2AddedAt;
  appliedLenses: Array<unknown>;
  autoLenses?: unknown;
  availableSignals: Array<unknown>;
  canAdd: boolean;
  canEditItems: boolean;
  canEditMetadata: boolean;
  canMixPlaylist: boolean;
  canPlay: null;
  canRemove: boolean;
  canReportAnnotationAbuse: boolean;
  collaborators: RootlistAPIContentsItemsItemCollaborators;
  description: string;
  duration: null;
  dynamicColors: null;
  formatListData: RootlistAPIContentsItemsItem2FormatListData;
  hasDateAdded: boolean;
  hasEpisodes: null;
  hasMusicVideos: null;
  hasPodcastChapters: boolean;
  hasSpotifyAudiobooks: boolean;
  hasSpotifyTracks: null;
  images: Array<Record<string, unknown>>;
  isLoaded: boolean;
  isOwnedBySelf: boolean;
  isPublished: boolean;
  isRootlistable: boolean;
  isSaved: boolean;
  madeFor: null;
  name: string;
  owner: RootlistAPIContentsItemsItemOwner;
  permissions: null;
  totalLength: number;
  totalLikes: null;
  type: string;
  unfilteredTotalLength: number;
  uri: string;
  watchFeedEntityEntryPoint?: unknown;
}

export interface RootlistAPIContentsItemsItem2AddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItem2FormatListData {
  attributes: Record<string, unknown>;
  type: string;
}

export interface RootlistAPIContentsItemsItem3 {
  acceptsItemTypes?: unknown;
  addedAt: RootlistAPIContentsItemsItem3AddedAt;
  appliedLenses: Array<unknown>;
  autoLenses?: unknown;
  availableSignals: Array<unknown>;
  canAdd: boolean;
  canEditItems: boolean;
  canEditMetadata: boolean;
  canMixPlaylist: boolean;
  canPlay: null;
  canRemove: boolean;
  canReportAnnotationAbuse: boolean;
  collaborators: RootlistAPIContentsItemsItemCollaborators;
  description: string;
  duration: null;
  dynamicColors: null;
  formatListData: RootlistAPIContentsItemsItemFormatListData;
  hasDateAdded: boolean;
  hasEpisodes: null;
  hasMusicVideos: null;
  hasPodcastChapters: boolean;
  hasSpotifyAudiobooks: boolean;
  hasSpotifyTracks: null;
  images: Array<Record<string, unknown>>;
  isLoaded: boolean;
  isOwnedBySelf: boolean;
  isPublished: boolean;
  isRootlistable: boolean;
  isSaved: boolean;
  madeFor: null;
  name: string;
  owner: RootlistAPIContentsItemsItemOwner;
  permissions: null;
  totalLength: number;
  totalLikes: null;
  type: string;
  unfilteredTotalLength: number;
  uri: string;
  watchFeedEntityEntryPoint?: unknown;
}

export interface RootlistAPIContentsItemsItem3AddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItem4 {
  addedAt: RootlistAPIContentsItemsItem4AddedAt;
  items: Array<Record<string, unknown>>;
  name: string;
  type: string;
  uri: string;
}

export interface RootlistAPIContentsItemsItem4AddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItem5 {
  acceptsItemTypes?: unknown;
  addedAt: RootlistAPIContentsItemsItem5AddedAt;
  appliedLenses: Array<unknown>;
  autoLenses?: unknown;
  availableSignals: Array<unknown>;
  canAdd: boolean;
  canEditItems: boolean;
  canEditMetadata: boolean;
  canMixPlaylist: boolean;
  canPlay: null;
  canRemove: boolean;
  canReportAnnotationAbuse: boolean;
  collaborators: RootlistAPIContentsItemsItemCollaborators;
  description: string;
  duration: null;
  dynamicColors: null;
  formatListData: RootlistAPIContentsItemsItem5FormatListData;
  hasDateAdded: boolean;
  hasEpisodes: null;
  hasMusicVideos: null;
  hasPodcastChapters: boolean;
  hasSpotifyAudiobooks: boolean;
  hasSpotifyTracks: null;
  images: Array<Record<string, unknown>>;
  isLoaded: boolean;
  isOwnedBySelf: boolean;
  isPublished: boolean;
  isRootlistable: boolean;
  isSaved: boolean;
  madeFor: null;
  name: string;
  owner: RootlistAPIContentsItemsItemOwner;
  permissions: null;
  totalLength: number;
  totalLikes: null;
  type: string;
  unfilteredTotalLength: number;
  uri: string;
  watchFeedEntityEntryPoint?: unknown;
}

export interface RootlistAPIContentsItemsItem5AddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItem5FormatListData {
  attributes: Record<string, unknown>;
  type: string;
}

export interface RootlistAPIContentsItemsItemAddedAt {
  getDate(): number;
  getDay(): number;
  getFullYear(): number;
  getHours(): number;
  getMilliseconds(): number;
  getMinutes(): number;
  getMonth(): number;
  getSeconds(): number;
  getTime(): number;
  getTimezoneOffset(): number;
  getUTCDate(): number;
  getUTCDay(): number;
  getUTCFullYear(): number;
  getUTCHours(): number;
  getUTCMilliseconds(): number;
  getUTCMinutes(): number;
  getUTCMonth(): number;
  getUTCSeconds(): number;
  getYear(): number;
  setDate(arg0: unknown): unknown;
  setFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setMilliseconds(arg0: unknown): unknown;
  setMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setMonth(arg0: unknown, arg1: unknown): unknown;
  setSeconds(arg0: unknown, arg1: unknown): unknown;
  setTime(arg0: unknown): unknown;
  setUTCDate(arg0: unknown): unknown;
  setUTCFullYear(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCHours(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  setUTCMilliseconds(arg0: unknown): unknown;
  setUTCMinutes(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  setUTCMonth(arg0: unknown, arg1: unknown): unknown;
  setUTCSeconds(arg0: unknown, arg1: unknown): unknown;
  setYear(arg0: unknown): unknown;
  toDateString(): unknown;
  toGMTString(): unknown;
  toISOString(): unknown;
  toJSON(arg0: unknown): unknown;
  toLocaleDateString(): unknown;
  toLocaleString(): unknown;
  toLocaleTimeString(): unknown;
  toString(): unknown;
  toTemporalInstant(): unknown;
  toTimeString(): unknown;
  toUTCString(): unknown;
  valueOf(): unknown;
}

export interface RootlistAPIContentsItemsItemCollaborators {
  count: number;
  items: Array<unknown>;
}

export interface RootlistAPIContentsItemsItemFormatListData {
  attributes: Record<string, unknown>;
  type: string;
}

export interface RootlistAPIContentsItemsItemOwner {
  displayName: string;
  images: Array<unknown>;
  type: string;
  uri: string;
  username: string;
}

export interface RootlistAPIEvents {
  _aggregator: RootlistAPIEventsAggregator;
  _contains(arg0: unknown): Promise<unknown>;
  _emitter: RootlistAPIEventsEmitter;
  _numListeners: number;
  _subscription: RootlistAPIEventsSubscription;
  _yourLibraryClient: RootlistAPIEventsYourLibraryClient;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAddComplete(arg0: unknown, arg1: unknown): unknown;
  emitAddSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitCreatePlaylistComplete(arg0: unknown, arg1: unknown): unknown;
  emitCreatePlaylistSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitMoveComplete(arg0: unknown, arg1: unknown): unknown;
  emitMoveSync(arg0: unknown, arg1: unknown): unknown;
  emitRemoveComplete(arg0: unknown): unknown;
  emitRemoveSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateItems(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onContainsItems(arg0: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  onUpdate(): Promise<unknown>;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeToUpdates(): unknown;
  unsubscribeFromUpdates(): unknown;
}

export interface RootlistAPIEventsAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<string, number>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): Promise<unknown>;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<string, number>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface RootlistAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: RootlistAPIEventsEmitterListeners;
  _metaListeners: RootlistAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface RootlistAPIEventsEmitterListeners {
  operation: Array<RootlistAPIEventsEmitterListenersOperationItem>;
  operation_complete: Array<
    | RootlistAPIEventsEmitterListenersOperationCompleteItem
    | RootlistAPIEventsEmitterListenersOperationCompleteItem10
    | RootlistAPIEventsEmitterListenersOperationCompleteItem11
    | RootlistAPIEventsEmitterListenersOperationCompleteItem12
    | RootlistAPIEventsEmitterListenersOperationCompleteItem13
    | RootlistAPIEventsEmitterListenersOperationCompleteItem14
    | RootlistAPIEventsEmitterListenersOperationCompleteItem15
    | RootlistAPIEventsEmitterListenersOperationCompleteItem16
    | RootlistAPIEventsEmitterListenersOperationCompleteItem17
    | RootlistAPIEventsEmitterListenersOperationCompleteItem18
    | RootlistAPIEventsEmitterListenersOperationCompleteItem19
    | RootlistAPIEventsEmitterListenersOperationCompleteItem2
    | RootlistAPIEventsEmitterListenersOperationCompleteItem20
    | RootlistAPIEventsEmitterListenersOperationCompleteItem3
    | RootlistAPIEventsEmitterListenersOperationCompleteItem4
    | RootlistAPIEventsEmitterListenersOperationCompleteItem5
    | RootlistAPIEventsEmitterListenersOperationCompleteItem6
    | RootlistAPIEventsEmitterListenersOperationCompleteItem7
    | RootlistAPIEventsEmitterListenersOperationCompleteItem8
    | RootlistAPIEventsEmitterListenersOperationCompleteItem9
  >;
  update: Array<
    RootlistAPIEventsEmitterListenersUpdateItem | RootlistAPIEventsEmitterListenersUpdateItem2
  >;
  update_item: Array<
    | RootlistAPIEventsEmitterListenersUpdateItemItem
    | RootlistAPIEventsEmitterListenersUpdateItemItem10
    | RootlistAPIEventsEmitterListenersUpdateItemItem11
    | RootlistAPIEventsEmitterListenersUpdateItemItem12
    | RootlistAPIEventsEmitterListenersUpdateItemItem13
    | RootlistAPIEventsEmitterListenersUpdateItemItem14
    | RootlistAPIEventsEmitterListenersUpdateItemItem15
    | RootlistAPIEventsEmitterListenersUpdateItemItem2
    | RootlistAPIEventsEmitterListenersUpdateItemItem3
    | RootlistAPIEventsEmitterListenersUpdateItemItem4
    | RootlistAPIEventsEmitterListenersUpdateItemItem5
    | RootlistAPIEventsEmitterListenersUpdateItemItem6
    | RootlistAPIEventsEmitterListenersUpdateItemItem7
    | RootlistAPIEventsEmitterListenersUpdateItemItem8
    | RootlistAPIEventsEmitterListenersUpdateItemItem9
  >;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationCompleteItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersOperationItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersUpdateItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem10 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem11 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem12 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem13 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem14 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem15 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem5 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem6 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem7 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem8 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterListenersUpdateItemItem9 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface RootlistAPIEventsEmitterMetaListeners {
  add: RootlistAPIEventsEmitterMetaListenersAdd;
  remove: RootlistAPIEventsEmitterMetaListenersAdd;
}

export interface RootlistAPIEventsEmitterMetaListenersAdd {
  update: Array<RootlistAPIEventsEmitterMetaListenersAddUpdateItem>;
  update_item: Array<RootlistAPIEventsEmitterMetaListenersAddUpdateItemItem>;
}

export interface RootlistAPIEventsEmitterMetaListenersAddUpdateItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsEmitterMetaListenersAddUpdateItemItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface RootlistAPIEventsSubscription {
  cancel(): unknown;
}

export interface RootlistAPIEventsYourLibraryClient {
  all(arg0: unknown, arg1: unknown): unknown;
  alsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistPlaylists(arg0: unknown, arg1: unknown): unknown;
  getKeys(arg0: unknown, arg1: unknown): unknown;
  isCurated(arg0: unknown, arg1: unknown): unknown;
  movePin(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pin(arg0: unknown, arg1: unknown): unknown;
  setFilterOrder(arg0: unknown, arg1: unknown): unknown;
  streamAll(arg0: unknown, arg1: unknown): unknown;
  streamAlsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamIsCurated(arg0: unknown, arg1: unknown): unknown;
  streamTransferProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unPin(arg0: unknown, arg1: unknown): unknown;
}

export interface RootlistAPIMetadata {
  nrWritablePlaylistsAndFolders: number;
}

export interface RootlistAPIPlaylistDataClient {
  find(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  multiGet(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface RootlistAPIRootlistDataClient {
  get(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface RootlistAPIRootlistModificationClient {
  modify(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface SandboxSetupAPIClient {
  checkSandboxStatus(arg0: unknown, arg1: unknown): unknown;
  checkStudioInstalled(arg0: unknown, arg1: unknown): unknown;
  getKeepAwakeStatus(arg0: unknown, arg1: unknown): unknown;
  getOrchestratorToken(arg0: unknown, arg1: unknown): unknown;
  getVersions(arg0: unknown, arg1: unknown): unknown;
  installStudio(arg0: unknown, arg1: unknown): unknown;
  openStudio(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  resolvePermission(arg0: unknown, arg1: unknown): unknown;
  runSandboxSetup(arg0: unknown, arg1: unknown): unknown;
  subscribePermissionRequests(arg0: unknown, arg1: unknown): unknown;
  subscribeStudioInstallStatus(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface SandboxSetupAPISnapshot {
  compatibility: string;
  elevationExpected: boolean;
  factRevision: bigint;
  failureCode: null;
  launchGeneration: bigint;
  nativeReadinessContractVersion: number;
  readinessState: string;
  readyTransitionId: null;
  requestedReadinessContractVersion: number;
  requiredAction: string;
}

export interface SeekPanelsLoadedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SEEKPANELSLOADEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SeekPanelsLoadedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface Session {
  isAnonymous: boolean;
  locale: string;
  market: string;
}

export interface SettingsAPIAutoPlay {
  autoPlaySupported: SettingsAPIAutoPlayAutoPlaySupported;
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIAutoPlayAutoPlaySupported {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIAutoPlayAutoPlaySupportedPrefsApi {
  create(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  getAll(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  set(arg0: unknown, arg1: unknown): unknown;
  sub(arg0: unknown, arg1: unknown): unknown;
  subAll(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface SettingsAPIContentPreferences {
  allowExplicitContent: SettingsAPIContentPreferencesAllowExplicitContent;
  explicitContentForceDisallowed: SettingsAPIContentPreferencesExplicitContentForceDisallowed;
}

export interface SettingsAPIContentPreferencesAllowExplicitContent {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIContentPreferencesExplicitContentForceDisallowed {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIDisplay {
  miniplayerAutoOpen: SettingsAPIDisplayMiniplayerAutoOpen;
  nativeNotificationOnPlayerTransition: SettingsAPIDisplayNativeNotificationOnPlayerTransition;
  nativeOverlayOnMediaKeys: SettingsAPIDisplayNativeOverlayOnMediaKeys;
  newReleasesAnnoucements: SettingsAPIDisplayNewReleasesAnnoucements;
}

export interface SettingsAPIDisplayMiniplayerAutoOpen {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<(arg0: unknown) => unknown>;
  subscription: SettingsAPIDisplayMiniplayerAutoOpenSubscription;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIDisplayMiniplayerAutoOpenSubscription {
  cancel(): unknown;
}

export interface SettingsAPIDisplayNativeNotificationOnPlayerTransition {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIDisplayNativeOverlayOnMediaKeys {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIDisplayNewReleasesAnnoucements {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<(arg0: unknown) => unknown>;
  subscription: SettingsAPIDisplayNewReleasesAnnoucementsSubscription;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIDisplayNewReleasesAnnoucementsSubscription {
  cancel(): unknown;
}

export interface SettingsAPIEmployee {
  developerMode: SettingsAPIEmployeeDeveloperMode;
  isEmployee: SettingsAPIEmployeeIsEmployee;
  showChromeToolbar: SettingsAPIEmployeeShowChromeToolbar;
}

export interface SettingsAPIEmployeeDeveloperMode {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIEmployeeIsEmployee {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: null;
}

export interface SettingsAPIEmployeeShowChromeToolbar {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIHardwareAcceleration {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPILanguage {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIPlayback {
  audioCrossfade: SettingsAPIPlaybackAudioCrossfade;
  audioCrossfadeMs: SettingsAPIPlaybackAudioCrossfadeMs;
  autoMix: SettingsAPIPlaybackAutoMix;
  gapless: SettingsAPIPlaybackGapless;
  loudnessBalancePodcasts: SettingsAPIPlaybackLoudnessBalancePodcasts;
  monoAudio: SettingsAPIPlaybackMonoAudio;
  smartShuffle: SettingsAPIPlaybackSmartShuffle;
}

export interface SettingsAPIPlaybackAudioCrossfade {
  activeFetch: null;
  extractFromChange(arg0: unknown): unknown;
  extractFromSettings(arg0: unknown): unknown;
  fetchGeneration: number;
  fieldId: number;
  getValue(): Promise<boolean>;
  invalidateFetch(): unknown;
  key: string;
  loadValue(): unknown;
  notifySubscribers(): unknown;
  rpc: SettingsAPIPlaybackAudioCrossfadeRpc;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subValue(arg0: unknown): unknown;
  toFieldValue(arg0: unknown): unknown;
  unsubscribeFromStream: null;
  value: boolean;
}

export interface SettingsAPIPlaybackAudioCrossfadeMs {
  activeFetch: null;
  extractFromChange(arg0: unknown): unknown;
  extractFromSettings(arg0: unknown): unknown;
  fetchGeneration: number;
  fieldId: number;
  getValue(): Promise<number>;
  invalidateFetch(): unknown;
  key: string;
  loadValue(): unknown;
  notifySubscribers(): unknown;
  rpc: SettingsAPIPlaybackAudioCrossfadeRpc;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subValue(arg0: unknown): unknown;
  toFieldValue(arg0: unknown): unknown;
  unsubscribeFromStream: null;
  value: number;
}

export interface SettingsAPIPlaybackAudioCrossfadeRpc {
  getDeviceSettings(arg0: unknown, arg1: unknown): unknown;
  getSettings(arg0: unknown, arg1: unknown): unknown;
  getShuffleState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setDeviceSettings(arg0: unknown, arg1: unknown): unknown;
  setDeviceStreamQuality(arg0: unknown, arg1: unknown): unknown;
  setMediaMode(arg0: unknown, arg1: unknown): unknown;
  setSettings(arg0: unknown, arg1: unknown): unknown;
  setShuffleState(arg0: unknown, arg1: unknown): unknown;
  streamDeviceSettingFieldChanges(arg0: unknown, arg1: unknown): unknown;
  streamSettingChanges(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface SettingsAPIPlaybackAutoMix {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIPlaybackGapless {
  activeFetch: null;
  extractFromChange(arg0: unknown): unknown;
  extractFromSettings(arg0: unknown): unknown;
  fetchGeneration: number;
  fieldId: number;
  getValue(): Promise<boolean>;
  invalidateFetch(): unknown;
  key: string;
  loadValue(): unknown;
  notifySubscribers(): unknown;
  rpc: SettingsAPIPlaybackAudioCrossfadeRpc;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subValue(arg0: unknown): unknown;
  toFieldValue(arg0: unknown): unknown;
  unsubscribeFromStream: null;
  value: boolean;
}

export interface SettingsAPIPlaybackLoudnessBalancePodcasts {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIPlaybackMonoAudio {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIPlaybackSmartShuffle {
  getValue(): Promise<boolean>;
  key: string;
  playbackSettingsAPI: SettingsAPIPlaybackAudioCrossfadeRpc;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subValue(arg0: unknown): unknown;
  unsubscribeFromStreamSettingChanges: null;
  value: boolean;
}

export interface SettingsAPIProxySettings {
  address: SettingsAPIProxySettingsAddress;
  mode: SettingsAPIProxySettingsMode;
  password: SettingsAPIProxySettingsPassword;
  username: SettingsAPIProxySettingsUsername;
}

export interface SettingsAPIProxySettingsAddress {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIProxySettingsMode {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<number>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: number;
}

export interface SettingsAPIProxySettingsPassword {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIProxySettingsUsername {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIQuality {
  autoAdjustQuality: SettingsAPIQualityAutoAdjustQuality;
  downloadAudioQuality: SettingsAPIQualityDownloadAudioQuality;
  getFormats(): Promise<Array<SettingsAPIQualityFormatsItem>>;
  maxSupportedQuality: SettingsAPIQualityDownloadAudioQualityMaxSupportedQuality;
  normalizeVolume: SettingsAPIQualityNormalizeVolume;
  parrot: SettingsAPIQualityParrot;
  remoteQuality: SettingsAPIQualityRemoteQuality;
  revokePetrel(): unknown;
  streamingQuality: SettingsAPIQualityStreamingQuality;
  volumeLevel: SettingsAPIQualityVolumeLevel;
}

export interface SettingsAPIQualityAutoAdjustQuality {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIQualityDownloadAudioQuality {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<number>;
  identifier: string;
  key: string;
  maxSupportedQuality: SettingsAPIQualityDownloadAudioQualityMaxSupportedQuality;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: number;
}

export interface SettingsAPIQualityDownloadAudioQualityMaxSupportedQuality {
  clampAudioQuality(arg0: unknown): Promise<unknown>;
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<number>;
  identifier: string;
  isPetrelEnabled: boolean;
  key: string;
  productStateApi: ProductStateAPI;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: number;
}

export interface SettingsAPIQualityFormatsItem {
  quality: number;
}

export interface SettingsAPIQualityNormalizeVolume {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIQualityParrot {
  getValue(): Promise<unknown>;
  key: string;
  setValue(): Promise<unknown>;
  subValue(): unknown;
}

export interface SettingsAPIQualityRemoteQuality {
  callbacks: Set<unknown>;
  connectService: SettingsAPIQualityRemoteQualityConnectService;
  getActiveDeviceId(): Promise<null>;
  getValue(arg0: unknown): Promise<unknown>;
  key: string;
  playbackSettingsService: SettingsAPIPlaybackAudioCrossfadeRpc;
  setValue(arg0: unknown): Promise<unknown>;
  stateSubscription: null;
  subValue(arg0: unknown): unknown;
}

export interface SettingsAPIQualityRemoteQualityConnectService {
  addDeviceToGroup(arg0: unknown, arg1: unknown): unknown;
  becomeInactive(arg0: unknown, arg1: unknown): unknown;
  cancelTransfer(arg0: unknown, arg1: unknown): unknown;
  clusterUpdateAfterBackendConnection(arg0: unknown, arg1: unknown): unknown;
  commitPreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  createStaticGroup(arg0: unknown, arg1: unknown): unknown;
  deleteGroup(arg0: unknown, arg1: unknown): unknown;
  fetchCluster(arg0: unknown, arg1: unknown): unknown;
  getDebugLevel(arg0: unknown, arg1: unknown): unknown;
  installSpotify(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  notifyAudioRouteChanged(arg0: unknown, arg1: unknown): unknown;
  observeLocalPlayerPlaying(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  performDiscovery(arg0: unknown, arg1: unknown): unknown;
  preparePreLoginTransfer(arg0: unknown, arg1: unknown): unknown;
  pull(arg0: unknown, arg1: unknown): unknown;
  refreshCluster(arg0: unknown, arg1: unknown): unknown;
  refreshPreLoginDeviceInstallation(arg0: unknown, arg1: unknown): unknown;
  removeDeviceFromGroup(arg0: unknown, arg1: unknown): unknown;
  rename(arg0: unknown, arg1: unknown): unknown;
  renameGroup(arg0: unknown, arg1: unknown): unknown;
  sendCommand(arg0: unknown, arg1: unknown): unknown;
  setDebugLevel(arg0: unknown, arg1: unknown): unknown;
  setPreferredIncarnation(arg0: unknown, arg1: unknown): unknown;
  state(arg0: unknown, arg1: unknown): unknown;
  stopScanning(arg0: unknown, arg1: unknown): unknown;
  transfer(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  wakeSleepingClusterDevices(arg0: unknown, arg1: unknown): unknown;
}

export interface SettingsAPIQualityStreamingQuality {
  applyFieldChange(arg0: unknown): Promise<unknown>;
  config: SettingsAPIQualityStreamingQualityConfig;
  deviceGeneration: number;
  fieldSubscriptionInitialized: boolean;
  getValue(): Promise<number>;
  handleFieldChange(arg0: unknown): unknown;
  handleInitializationError(arg0: unknown): unknown;
  initFieldSubscription(): unknown;
  initializeSetting(arg0: unknown): Promise<unknown>;
  initPlaybackDeviceSubscription(): unknown;
  key: string;
  notifySubscriber(arg0: unknown, arg1: unknown): unknown;
  notifySubscribers(): unknown;
  pendingFieldChangePromise: Promise<unknown>;
  playbackDeviceSource: PlaybackDeviceSource;
  playbackDeviceSubscriptionInitialized: boolean;
  playbackSettingsAPI: SettingsAPIPlaybackAudioCrossfadeRpc;
  publishValue(arg0: unknown): unknown;
  settingInitialized: boolean;
  setValue(arg0: unknown): Promise<unknown>;
  subscribers: Set<(arg0: unknown) => unknown>;
  subValue(arg0: unknown): unknown;
  value: number;
}

export interface SettingsAPIQualityStreamingQualityConfig {
  defaultValue: number;
  extractFromChange(arg0: unknown): unknown;
  extractFromSettings(arg0: unknown): unknown;
  fieldId: number;
  key: string;
  prepareValue(arg0: unknown): unknown;
  writeValue(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface SettingsAPIQualityVolumeLevel {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<number>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: number;
}

export interface SettingsAPIShuffle {
  shuffleAlgorithm: SettingsAPIShuffleShuffleAlgorithm;
}

export interface SettingsAPIShuffleShuffleAlgorithm {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPISocial {
  autoPublishPlaylist: SettingsAPISocialAutoPublishPlaylist;
  listPrivateByDefault: SettingsAPISocialListPrivateByDefault;
  privateSession: SettingsAPISocialPrivateSession;
  shareListeningActivity: SettingsAPISocialShareListeningActivity;
  shareListeningActivityInChats: SettingsAPISocialShareListeningActivityInChats;
  showMyTopArtists: SettingsAPISocialShowMyTopArtists;
}

export interface SettingsAPISocialAutoPublishPlaylist {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPISocialListPrivateByDefault {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPISocialPrivateSession {
  getValue(): Promise<boolean>;
  key: string;
  privateSessionAPI: PrivateSessionAPI;
  setValue(arg0: unknown): unknown;
  subs: Set<unknown>;
  subValue(arg0: unknown): unknown;
  unsubscribeFromPrivateSession: null;
  value: boolean;
}

export interface SettingsAPISocialShareListeningActivity {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPISocialShareListeningActivityInChats {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPISocialShowMyTopArtists {
  deserialize(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  productStateApi: ProductStateAPI;
  serialize(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIStartupBehaviour {
  autoStartMode: SettingsAPIStartupBehaviourAutoStartMode;
  closeToTray: SettingsAPIStartupBehaviourCloseToTray;
  enableLauncher: SettingsAPIStartupBehaviourEnableLauncher;
}

export interface SettingsAPIStartupBehaviourAutoStartMode {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIStartupBehaviourCloseToTray {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIStartupBehaviourEnableLauncher {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<boolean>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: boolean;
}

export interface SettingsAPIStorage {
  storageLocation: SettingsAPIStorageStorageLocation;
}

export interface SettingsAPIStorageStorageLocation {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<string>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  serializeValue(arg0: unknown): unknown;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<unknown>;
  subscription: null;
  subValue(arg0: unknown): unknown;
  value: string;
}

export interface SettingsAPIViewportZoom {
  deserializeValue(arg0: unknown): unknown;
  getValue(): Promise<number>;
  identifier: string;
  key: string;
  prefsApi: SettingsAPIAutoPlayAutoPlaySupportedPrefsApi;
  setValue(arg0: unknown): Promise<unknown>;
  subs: Set<(arg0: unknown) => unknown>;
  subscription: SettingsAPIViewportZoomSubscription;
  subValue(arg0: unknown): unknown;
  value: number;
  zoomApi: ZoomAPI;
}

export interface SettingsAPIViewportZoomSubscription {
  cancel(): unknown;
}

export interface ShowAPICapabilities {
  canFilter: boolean;
  canGetDefaultSort: boolean;
  canGetShowPlayedState: boolean;
  canMarkAsFinished: boolean;
  canSort: boolean;
}

export interface ShowAPIEvents {
  _aggregator: ShowAPIEventsAggregator;
  _emitter: ShowAPIEventsEmitter;
  _show_client: ShowAPIEventsShowClient;
  _subscriptions: Map<unknown, unknown>;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ShowAPIEventsAggregator {
  _additions: Map<unknown, unknown>;
  _batch: Map<unknown, unknown>;
  _deletions: Map<unknown, unknown>;
  _onAdd(arg0: unknown, arg1: unknown): unknown;
  _onBatch(arg0: unknown): unknown;
  _onRemove(arg0: unknown, arg1: unknown): unknown;
  _onUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _timeout: number;
  _timeoutId: null;
  getBatch(): Map<unknown, unknown>;
  onUpdate(): unknown;
  scheduleUpdate(): unknown;
  subscribe(arg0: unknown, arg1: unknown): unknown;
  unsubscribe(arg0: unknown, arg1: unknown): unknown;
}

export interface ShowAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: ShowAPIEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ShowAPIEventsEmitterMetaListeners {
  add: ShowAPIEventsEmitterMetaListenersAdd;
  remove: ShowAPIEventsEmitterMetaListenersAdd;
}

export interface ShowAPIEventsEmitterMetaListenersAdd {
  update_resume_episode_link: Array<ResumeEpisodeLinkItem>;
}

export interface ShowAPIEventsShowClient {
  getDecorate(arg0: unknown, arg1: unknown): unknown;
  getShow(arg0: unknown, arg1: unknown): unknown;
  getShowEpisode(arg0: unknown, arg1: unknown): unknown;
  getUnfinishedEpisodes(arg0: unknown, arg1: unknown): unknown;
  markShowAsPlayed(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subDecorate(arg0: unknown, arg1: unknown): unknown;
  subShow(arg0: unknown, arg1: unknown): unknown;
  subShowEpisode(arg0: unknown, arg1: unknown): unknown;
  subUnfinishedEpisodes(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ShowAPIPodcastPaywallsClient {
  options: Record<string, unknown>;
  putShowSubscription(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ShowAPIResumptionProgressClient {
  getAllDetails(arg0: unknown, arg1: unknown): unknown;
  getDetails(arg0: unknown, arg1: unknown): unknown;
  getProgress(arg0: unknown, arg1: unknown): unknown;
  getResumePoint(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  markAsFinished(arg0: unknown, arg1: unknown): unknown;
  markAsNotStarted(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subDetails(arg0: unknown, arg1: unknown): unknown;
  subProgress(arg0: unknown, arg1: unknown): unknown;
  subResumePoint(arg0: unknown, arg1: unknown): unknown;
  subState(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface ShuffleAPIContextPlayer {
  addToQueue(arg0: unknown, arg1: unknown): unknown;
  deleteSession(arg0: unknown, arg1: unknown): unknown;
  getError(arg0: unknown, arg1: unknown): unknown;
  getPlayHistory(arg0: unknown, arg1: unknown): unknown;
  getPositionState(arg0: unknown, arg1: unknown): unknown;
  getQueue(arg0: unknown, arg1: unknown): unknown;
  getState(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pause(arg0: unknown, arg1: unknown): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  playAsNextInQueue(arg0: unknown, arg1: unknown): unknown;
  playPrepared(arg0: unknown, arg1: unknown): unknown;
  preparePlay(arg0: unknown, arg1: unknown): unknown;
  resume(arg0: unknown, arg1: unknown): unknown;
  seekTo(arg0: unknown, arg1: unknown): unknown;
  setOptions(arg0: unknown, arg1: unknown): unknown;
  setQueue(arg0: unknown, arg1: unknown): unknown;
  setRepeatingContext(arg0: unknown, arg1: unknown): unknown;
  setRepeatingTrack(arg0: unknown, arg1: unknown): unknown;
  setShufflingContext(arg0: unknown, arg1: unknown): unknown;
  setSleepTimer(arg0: unknown, arg1: unknown): unknown;
  signal(arg0: unknown, arg1: unknown): unknown;
  skipNext(arg0: unknown, arg1: unknown): unknown;
  skipPrev(arg0: unknown, arg1: unknown): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  updateContext(arg0: unknown, arg1: unknown): unknown;
  updateContextPage(arg0: unknown, arg1: unknown): unknown;
  updateContextTrack(arg0: unknown, arg1: unknown): unknown;
  updateViewUri(arg0: unknown, arg1: unknown): unknown;
}

export interface ShuffleAPIEvents {
  _emitter: ShuffleAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAvailabilityUpdate(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateShuffleModeCompleteSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateShuffleModeErrorSync(arg0: unknown, arg1: unknown): unknown;
  emitUpdateShuffleModeSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface ShuffleAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: ShuffleAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface ShuffleAPIEventsEmitterListeners {
  availability_update: Array<ShuffleAPIEventsEmitterListenersAvailabilityUpdateItem>;
  update: Array<ShuffleAPIEventsEmitterListenersUpdateItem>;
  update_complete: Array<
    | ShuffleAPIEventsEmitterListenersUpdateCompleteItem
    | ShuffleAPIEventsEmitterListenersUpdateCompleteItem2
  >;
  update_error: Array<ShuffleAPIEventsEmitterListenersUpdateErrorItem>;
}

export interface ShuffleAPIEventsEmitterListenersAvailabilityUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ShuffleAPIEventsEmitterListenersUpdateCompleteItem {
  listener(arg0: unknown): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface ShuffleAPIEventsEmitterListenersUpdateCompleteItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface ShuffleAPIEventsEmitterListenersUpdateErrorItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface ShuffleAPIEventsEmitterListenersUpdateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SingAlongAPIKaraokeServiceClient {
  getStatus(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  postStatus(arg0: unknown, arg1: unknown): unknown;
  postVocalVolume(arg0: unknown, arg1: unknown): unknown;
  subscribeToEvents(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface SocialConnectAPIApprovalCoordinator {
  action: null;
  api: SocialConnectAPIApprovalCoordinatorApi;
  cancelApprovalRequest(arg0: unknown): unknown;
  currentScope(): unknown;
  decideApprovalRequest(arg0: unknown, arg1: unknown): unknown;
  endUpgradeRequest(arg0: unknown): unknown;
  feedback: null;
  finishFeedback(arg0: unknown): unknown;
  getApprovalState(): SocialConnectAPIApprovalCoordinatorApprovalState;
  jamStatus: SocialConnectAPIApprovalCoordinatorJamStatus;
  listeners: Set<unknown>;
  perform(arg0: unknown, arg1: unknown): unknown;
  receiveApprovalResult(arg0: unknown): unknown;
  receiveStatus(arg0: unknown): unknown;
  reconcileGrant(): unknown;
  refreshApprovalState(): Promise<unknown>;
  rejectAllApprovalRequests(): unknown;
  requestJoinApproval(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  requestPermissionUpgrade(arg0: unknown): unknown;
  scope: string;
  service: SocialConnectAPIApprovalCoordinatorService;
  state: SocialConnectAPIApprovalCoordinatorApprovalState;
  subscribeToApprovalState(arg0: unknown): unknown;
  syncScope(): unknown;
  trackRequest(arg0: unknown, arg1: unknown): unknown;
  update(arg0: unknown): unknown;
  visibleActiveRequest(arg0: unknown): unknown;
}

export interface SocialConnectAPIApprovalCoordinatorApi {
  getCurrentSession(): null;
  getEvents(): SocialConnectAPIApprovalCoordinatorApiEvents;
}

export interface SocialConnectAPIApprovalCoordinatorApiEvents {
  _emitter: SocialConnectAPIApprovalCoordinatorApiEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: SocialConnectAPIApprovalCoordinatorApiEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListeners {
  approval_outcome: Array<SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersApprovalOutcomeItem>;
  joined: Array<SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersJoinedItem>;
  left: Array<SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersLeftItem>;
  left_remote_session: Array<LeftRemoteSessionItem>;
  session_ended: Array<SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersSessionEndedItem>;
  session_message: Array<SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersSessionMessageItem>;
  update: Array<
    | SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem
    | SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem2
    | SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem3
  >;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersApprovalOutcomeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersJoinedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersLeftItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersSessionEndedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersSessionMessageItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApiEventsEmitterListenersUpdateItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIApprovalCoordinatorApprovalState {
  actionPending: boolean;
  activeRequest: null;
  error: boolean;
  loading: boolean;
  pendingRequests: Array<unknown>;
  sessionId: null;
}

export interface SocialConnectAPIApprovalCoordinatorJamStatus {
  canApplyStatus(arg0: unknown, arg1: unknown): unknown;
  fetchStatus(): unknown;
  getGeneration(): number;
  getSnapshot(): SocialConnectAPIApprovalCoordinatorJamStatusSnapshot;
  inFlightReads: Set<unknown>;
  invalidate(): unknown;
  lastRefreshAt: number;
  listeners: Set<(arg0: unknown) => unknown>;
  mutationVersion: number;
  pending: null;
  publish(arg0: unknown): unknown;
  read(arg0: unknown): unknown;
  reconnect(arg0: unknown): unknown;
  refresh(): Promise<unknown>;
  snapshot: SocialConnectAPIApprovalCoordinatorJamStatusSnapshot;
  start(arg0: unknown): unknown;
  subscribe(arg0: unknown): unknown;
}

export interface SocialConnectAPIApprovalCoordinatorJamStatusSnapshot {
  error: boolean;
  generation: number;
  loading: boolean;
  status: SocialConnectAPIApprovalCoordinatorJamStatusSnapshotStatus;
  version: number;
}

export interface SocialConnectAPIApprovalCoordinatorJamStatusSnapshotStatus {
  activeApprovalRequest?: unknown;
  approvalRequestQueue?: unknown;
  device_broadcast_status: SocialConnectAPIApprovalCoordinatorJamStatusSnapshotStatusDeviceBroadcastStatus;
  device_broadcast_statuses?: unknown;
  session?: unknown;
}

export interface SocialConnectAPIApprovalCoordinatorJamStatusSnapshotStatusDeviceBroadcastStatus {
  broadcast_status: number;
  device_id: string;
  logical_playback_identifier?: unknown;
  output_device_info?: unknown;
  social_radar_token?: unknown;
  timestamp: string;
}

export interface SocialConnectAPIApprovalCoordinatorService {
  _requestBuilder: RequestBuilder;
  _transport: Transport;
  acceptApprovalRequest(arg0: unknown): Promise<unknown>;
  cancelApprovalRequest(arg0: unknown): Promise<unknown>;
  createSession(arg0: unknown): Promise<unknown>;
  deleteSession(arg0: unknown): Promise<unknown>;
  fetchCurrentSession(): Promise<unknown>;
  getLocalDeviceId(): string;
  getSessionInfo(arg0: unknown): Promise<unknown>;
  joinSession(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  kickAllParticipants(arg0: unknown): Promise<unknown>;
  leaveSession(arg0: unknown): Promise<unknown>;
  lookupListeningActivityToken(arg0: unknown): Promise<unknown>;
  onConnected(arg0: unknown): unknown;
  rejectAllApprovalRequests(): Promise<unknown>;
  rejectApprovalRequest(arg0: unknown): Promise<unknown>;
  removeSessionMember(arg0: unknown, arg1: unknown): Promise<unknown>;
  requestJoinApproval(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  requestPermissionUpgrade(arg0: unknown, arg1: unknown): Promise<unknown>;
  resolveJam(arg0: unknown): Promise<unknown>;
  sendApprovalRequest(arg0: unknown, arg1: unknown): Promise<unknown>;
  setBroadcastStatus(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  setParticipantVolumeControl(arg0: unknown): Promise<unknown>;
  setQueueOnlyMode(arg0: unknown): Promise<unknown>;
  waitForLocalDeviceId(): unknown;
}

export interface SocialConnectAPIBroadcastingEvents {
  _emitter: SocialConnectAPIBroadcastingEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  broadcastStatus: SocialConnectAPIBroadcastingEventsBroadcastStatus;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface SocialConnectAPIBroadcastingEventsBroadcastStatus {
  current: number;
}

export interface SocialConnectAPIBroadcastingEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: SocialConnectAPIBroadcastingEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface SocialConnectAPIBroadcastingEventsEmitterMetaListeners {
  add: SocialConnectAPIBroadcastingEventsEmitterMetaListenersAdd;
  remove: Record<string, unknown>;
}

export interface SocialConnectAPIBroadcastingEventsEmitterMetaListenersAdd {
  broadcast_status_update: Array<BroadcastStatusUpdateItem>;
}

export interface SocialConnectAPIFetchShortLinkInFlightCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  deleteOnSettle(arg0: unknown, arg1: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface SocialConnectAPILocalNetSessionDevices {
  devices: Array<unknown>;
}

export interface SocialConnectAPIOrCreateSessionInFlightCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  deleteOnSettle(arg0: unknown, arg1: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface SocialConnectAPIServiceEvents {
  _emitter: SocialConnectAPIServiceEventsEmitter;
  _message_subscription: SocialConnectAPIServiceEventsMessageSubscription;
  _pubSubAPI: PubSubAPI;
  _update_subscription: SocialConnectAPIServiceEventsUpdateSubscription;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  approvalInvalidationSubscription: SocialConnectAPIServiceEventsApprovalInvalidationSubscription;
  approvalSubscription: SocialConnectAPIServiceEventsApprovalSubscription;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  numMessageListeners: number;
  numUpdateListeners: number;
  numUpgradeListeners: number;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  onSessionMessage(arg0: unknown): unknown;
  onSessionUpdate(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  subscribeToMessages(): unknown;
  subscribeToUpdates(): unknown;
  subscribeToUpgradeMessages(): unknown;
  unsubscribeToMessages(): unknown;
  unsubscribeToUpdates(): unknown;
  unsubscribeToUpgradeMessages(): unknown;
  upgradeSubscription: null;
}

export interface SocialConnectAPIServiceEventsApprovalInvalidationSubscription {
  cancel(): unknown;
}

export interface SocialConnectAPIServiceEventsApprovalSubscription {
  cancel(): unknown;
}

export interface SocialConnectAPIServiceEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: SocialConnectAPIServiceEventsEmitterListeners;
  _metaListeners: SocialConnectAPIServiceEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface SocialConnectAPIServiceEventsEmitterListeners {
  APPROVAL_REQUEST_UPDATE: Array<APPROVALREQUESTUPDATEItem | APPROVALREQUESTUPDATEItem2>;
  APPROVAL_STATE_INVALIDATED: Array<APPROVALSTATEINVALIDATEDItem>;
  SESSION_MESSAGE: Array<SocialConnectAPIServiceEventsEmitterListenersSESSIONMESSAGEItem>;
  SESSION_UPDATE: Array<SocialConnectAPIServiceEventsEmitterListenersSESSIONUPDATEItem>;
}

export interface SocialConnectAPIServiceEventsEmitterListenersSESSIONMESSAGEItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIServiceEventsEmitterListenersSESSIONUPDATEItem {
  listener(arg0: unknown): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIServiceEventsEmitterMetaListeners {
  add: SocialConnectAPIServiceEventsEmitterMetaListenersAdd;
  remove: SocialConnectAPIServiceEventsEmitterMetaListenersAdd;
}

export interface SocialConnectAPIServiceEventsEmitterMetaListenersAdd {
  APPROVAL_REQUEST_UPDATE: Array<APPROVALREQUESTUPDATEItem3>;
  APPROVAL_STATE_INVALIDATED: Array<APPROVALSTATEINVALIDATEDItem2>;
  MEMBERSHIP_UPGRADE_MESSAGE: Array<MEMBERSHIPUPGRADEMESSAGEItem>;
  SESSION_MESSAGE: Array<SocialConnectAPIServiceEventsEmitterMetaListenersAddSESSIONMESSAGEItem>;
  SESSION_UPDATE: Array<SocialConnectAPIServiceEventsEmitterMetaListenersAddSESSIONUPDATEItem>;
}

export interface SocialConnectAPIServiceEventsEmitterMetaListenersAddSESSIONMESSAGEItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIServiceEventsEmitterMetaListenersAddSESSIONUPDATEItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface SocialConnectAPIServiceEventsMessageSubscription {
  cancel(): unknown;
}

export interface SocialConnectAPIServiceEventsUpdateSubscription {
  cancel(): unknown;
}

export interface SocialConnectAPIShortLinkCaches {
  shortLinkCache: SocialConnectAPIShortLinkCachesShortLinkCache;
  shortLinkQRCache: SocialConnectAPIShortLinkCachesShortLinkQRCache;
}

export interface SocialConnectAPIShortLinkCachesShortLinkCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface SocialConnectAPIShortLinkCachesShortLinkQRCache {
  _cache: Map<unknown, unknown>;
  _ttl: null;
  cleanup(): unknown;
  clear(): unknown;
  create(arg0: unknown, arg1: unknown): unknown;
  delete(arg0: unknown): unknown;
  entries(): unknown;
  get(arg0: unknown): unknown;
  getExpiry(): null;
  has(arg0: unknown): unknown;
  isExpired(arg0: unknown, arg1: unknown): unknown;
  peek(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface SocialConnectAPISocialConnectBroadcastingAPI {
  _desktop_local_net_session_client: LocalNetSessionClient;
  _eventSender: EventSender;
  _isBLEJamBroadcastingEnabled: boolean;
  _pubSubAPI: PubSubAPI;
  _socialConnectServiceClient: SocialConnectAPIApprovalCoordinatorService;
  activeDeviceId: string;
  broadcastStatus: SocialConnectAPIBroadcastingEventsBroadcastStatus;
  broadcastStatusUpdatesSubscription: SocialConnectAPISocialConnectBroadcastingAPIBroadcastStatusUpdatesSubscription;
  events: SocialConnectAPIBroadcastingEvents;
  getEvents(): SocialConnectAPIBroadcastingEvents;
  getLocalNetSessionDevices(): SocialConnectAPILocalNetSessionDevices;
  handleBroadcastStatusUpdate(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  latestScanningResponse: SocialConnectAPILocalNetSessionDevices;
  outputDeviceInfo: null;
  setBroadcastStatus(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  startBroadcastingBluetoothSessionDevice(arg0: unknown): Promise<unknown>;
  startScanningForLocalNetSessionDevices(): unknown;
  stopBroadcastingBluetoothSessionDevice(): Promise<unknown>;
  subscribeToBroadcastStatusUpdates(): unknown;
}

export interface SocialConnectAPISocialConnectBroadcastingAPIBroadcastStatusUpdatesSubscription {
  cancel(): unknown;
}

export interface SocialConnectAPISocialConnectProductState {
  addListener(arg0: unknown): unknown;
  getJamExperience(): string;
  isJamFreeEnabled: boolean;
  isJamPremiumEnabled: boolean;
  listeners: Set<(arg0: unknown) => unknown>;
  productStateApi: ProductStateAPI;
}

export interface StandalonePlayerCoordinatorAPICodecPriorities {
  av01: number;
  avc1: number;
  vp9: number;
}

export interface StandalonePlayerCoordinatorAPIInstances {
  delete(arg0: unknown): unknown;
  get(arg0: unknown): unknown;
  getOrInsert(arg0: unknown, arg1: unknown): unknown;
  getOrInsertComputed(arg0: unknown, arg1: unknown): unknown;
  has(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
}

export interface StandalonePlayerCoordinatorAPIOutroReporter {
  _calculateIsVideoOn(arg0: unknown): unknown;
  _createPlaybackMetadataStore(arg0: unknown): unknown;
  _eventSender: EventSender;
  _getPlaybackMetadataStore(arg0: unknown): unknown;
  _hasUserAgent: boolean;
  _onDurationChanged(arg0: unknown): unknown;
  _onMediaPlaybackModeChanged(arg0: unknown): unknown;
  _onMutedChanged(arg0: unknown): unknown;
  _onPaused(arg0: unknown): unknown;
  _onPlaybackSpeedChanged(arg0: unknown): unknown;
  _onPlaying(arg0: unknown): unknown;
  _onPositionChanged(arg0: unknown): unknown;
  _onProgress(arg0: unknown): unknown;
  _onResumeFulfilled(arg0: unknown): unknown;
  _onTrackingDataCreated(arg0: unknown): unknown;
  _onTrackingDataFinalized(arg0: unknown): unknown;
  _onVideoSurfaceChanged(arg0: unknown): unknown;
  _onVideoVisibilityChanged(arg0: unknown): unknown;
  _reportingInterval: number;
  _sendSegment(arg0: unknown, arg1: unknown): unknown;
  _testId?: unknown;
  deregister(arg0: unknown): unknown;
  register(arg0: unknown): unknown;
}

export interface StudioInstallerAPIClient {
  checkSandboxStatus(arg0: unknown, arg1: unknown): unknown;
  checkStudioInstalled(arg0: unknown, arg1: unknown): unknown;
  getKeepAwakeStatus(arg0: unknown, arg1: unknown): unknown;
  getOrchestratorToken(arg0: unknown, arg1: unknown): unknown;
  getVersions(arg0: unknown, arg1: unknown): unknown;
  installStudio(arg0: unknown, arg1: unknown): unknown;
  openStudio(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  resolvePermission(arg0: unknown, arg1: unknown): unknown;
  runSandboxSetup(arg0: unknown, arg1: unknown): unknown;
  subscribePermissionRequests(arg0: unknown, arg1: unknown): unknown;
  subscribeStudioInstallStatus(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface StudioInstallerAPISnapshot {
  bytesReceived: number;
  bytesTotal: number;
  error: null;
  status: string;
}

export interface StudioInstallerAPIStatusCancellable {
  cancel(): unknown;
}

export interface SubtitleLanguageChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguageChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguageChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguagesChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguagesLoadedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguagesLoadedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleLanguagesLoadedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleVisibilityChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleVisibilityChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SubtitleVisibilityChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface SuperConnectAPIScClient {
  checkSandboxStatus(arg0: unknown, arg1: unknown): unknown;
  checkStudioInstalled(arg0: unknown, arg1: unknown): unknown;
  getKeepAwakeStatus(arg0: unknown, arg1: unknown): unknown;
  getOrchestratorToken(arg0: unknown, arg1: unknown): unknown;
  getVersions(arg0: unknown, arg1: unknown): unknown;
  installStudio(arg0: unknown, arg1: unknown): unknown;
  openStudio(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  resolvePermission(arg0: unknown, arg1: unknown): unknown;
  runSandboxSetup(arg0: unknown, arg1: unknown): unknown;
  subscribePermissionRequests(arg0: unknown, arg1: unknown): unknown;
  subscribeStudioInstallStatus(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface TimeKeeperReporter {
  enabled: boolean;
  eventSender: EventSender;
  isAuthenticated: boolean;
  send(arg0: unknown): unknown;
  setAuthenticated(arg0: unknown): unknown;
  setEnabled(arg0: unknown): unknown;
}

export interface TokenProviderDesktopClient {
  getToken(arg0: unknown, arg1: unknown): unknown;
  onPermanentError(arg0: unknown, arg1: unknown): unknown;
  onTokenCleared(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface TokenProviderDesktopToken {
  accessToken: string;
  accessTokenExpirationTimestampMs: number;
  isAnonymous: boolean;
  tokenType: string;
}

export interface TokenProviderDesktopTokenClearedSubscription {
  cancel(): unknown;
}

export interface TrackingDataCreatedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TRACKINGDATACREATEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataCreatedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TRACKINGDATACREATEDItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataCreatedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataCreatedItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataCreatedItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataFinalizedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TRACKINGDATAFINALIZEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataFinalizedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TRACKINGDATAFINALIZEDItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataFinalizedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataFinalizedItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingDataFinalizedItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TrackingFirstQuartileItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TrackingThirdQuartileItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TranslationsValue {
  one: string;
  other: string;
}

export interface TransportConnectionObserver {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: TransportConnectionObserverListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _navigator: unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  isOnline(): boolean;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface TransportConnectionObserverListeners {
  beforeunload: Array<TransportConnectionObserverListenersBeforeunloadItem>;
  offline: Array<TransportConnectionObserverListenersOfflineItem>;
  online: Array<TransportConnectionObserverListenersOnlineItem>;
}

export interface TransportConnectionObserverListenersBeforeunloadItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportConnectionObserverListenersOfflineItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportConnectionObserverListenersOnlineItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportCounter {
  _baseTime: number;
  _ceiling: number;
  _curve: string;
  _jitter: boolean;
  getTime(arg0: unknown): unknown;
}

export interface TransportEndpoints {
  dealer: string;
  webapi: string;
  webgate: string;
}

export interface TransportFetch {
  readonly __esModule: boolean;
  isSupported(): boolean;
  request(arg0: unknown): Promise<unknown>;
}

export interface TransportListeners {
  access_token: Array<unknown>;
  authenticated: Array<TransportListenersAuthenticatedItem>;
  authentication_failed: Array<
    TransportListenersAuthenticationFailedItem | TransportListenersAuthenticationFailedItem2
  >;
  before_online_disconnect: Array<unknown>;
  connected: Array<TransportListenersConnectedItem | TransportListenersConnectedItem2>;
  connection_id: Array<unknown>;
  disconnected: Array<TransportListenersDisconnectedItem>;
  endpoints_resolved: Array<unknown>;
  logged_out: Array<TransportListenersLoggedOutItem>;
  offline: Array<unknown>;
  online: Array<unknown>;
  reconnected: Array<TransportListenersReconnectedItem | TransportListenersReconnectedItem2>;
  reconnecting: Array<TransportListenersReconnectingItem>;
}

export interface TransportListenersAccessTokenItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem141 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem2 {
  listener(): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAccessTokenItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAuthenticatedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAuthenticationFailedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersAuthenticationFailedItem2 {
  listener(): Promise<unknown>;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectedItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersConnectionIdItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersDisconnectedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersEndpointsResolvedItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersLoggedOutItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOfflineItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem10 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem100 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem101 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem102 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem103 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem104 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem105 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem106 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem107 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem108 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem109 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem11 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem110 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem111 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem112 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem113 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem114 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem115 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem116 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem117 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem118 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem119 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem12 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem120 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem121 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem122 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem123 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem124 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem125 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem126 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem127 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem128 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem129 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem13 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem130 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem131 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem132 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem133 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem134 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem135 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem136 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem137 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem138 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem139 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem14 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem140 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem15 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem16 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem17 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem18 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem19 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem20 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem21 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem22 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem23 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem24 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem25 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem26 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem27 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem28 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem29 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem30 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem31 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem32 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem33 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem34 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem35 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem36 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem37 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem38 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem39 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem4 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem40 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem41 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem42 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem43 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem44 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem45 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem46 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem47 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem48 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem49 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem50 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem51 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem52 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem53 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem54 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem55 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem56 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem57 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem58 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem59 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem6 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem60 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem61 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem62 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem63 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem64 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem66 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem67 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem68 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem69 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem7 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem70 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem71 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem72 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem73 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem74 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem75 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem76 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem77 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem78 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem79 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem8 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem80 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem81 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem82 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem83 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem84 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem85 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem86 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem87 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem88 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem89 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem9 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem90 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem91 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem92 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem93 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem94 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem95 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem96 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem97 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem98 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersOnlineItem99 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersReconnectedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersReconnectedItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportListenersReconnectingItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportMetaListeners {
  add: TransportMetaListenersAdd;
  remove: TransportMetaListenersAdd;
}

export interface TransportMetaListenersAdd {
  authenticated: Array<TransportMetaListenersAddAuthenticatedItem>;
  connected: Array<TransportMetaListenersAddConnectedItem>;
  connection_id: Array<TransportMetaListenersAddConnectionIdItem>;
}

export interface TransportMetaListenersAddAuthenticatedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportMetaListenersAddConnectedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportMetaListenersAddConnectionIdItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediator {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: TransportPluginMediatorListeners;
  _metaListeners: TransportPluginMediatorMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface TransportPluginMediatorListeners {
  plugin_connection_info: Array<PluginConnectionInfoItem>;
  plugin_disconnected: Array<TransportPluginMediatorListenersPluginDisconnectedItem>;
  plugin_message: Array<TransportPluginMediatorListenersPluginMessageItem>;
  transport_authenticate: Array<TransportPluginMediatorListenersTransportAuthenticateItem>;
  transport_before_process_request: Array<BeforeProcessRequestItem | BeforeProcessRequestItem2>;
  transport_before_send_request: Array<BeforeSendRequestItem>;
  transport_connect: Array<TransportPluginMediatorListenersTransportConnectItem>;
  transport_disconnect: Array<TransportPluginMediatorListenersTransportDisconnectItem>;
}

export interface TransportPluginMediatorListenersPluginDisconnectedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorListenersPluginMessageItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorListenersTransportAuthenticateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorListenersTransportConnectItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorListenersTransportDisconnectItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorMetaListeners {
  add: TransportPluginMediatorMetaListenersAdd;
  remove: TransportPluginMediatorMetaListenersAdd;
}

export interface TransportPluginMediatorMetaListenersAdd {
  transport_authenticate: Array<TransportPluginMediatorMetaListenersAddTransportAuthenticateItem>;
  transport_connect: Array<TransportPluginMediatorMetaListenersAddTransportConnectItem>;
}

export interface TransportPluginMediatorMetaListenersAddTransportAuthenticateItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginMediatorMetaListenersAddTransportConnectItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValue {
  _dealer: TransportPluginsValueDealer;
  _mediator: TransportPluginMediator;
  _onDealerConnectionId(arg0: unknown): unknown;
  _onDealerDisconnected(arg0: unknown): unknown;
  _onDealerError(arg0: unknown): unknown;
  _onDealerMessage(arg0: unknown): unknown;
  _onDealerRequest(arg0: unknown): unknown;
  _onTransportAuthenticate(arg0: unknown): unknown;
  _onTransportConnect(arg0: unknown): unknown;
  _onTransportDisconnect(): unknown;
  api: TransportPluginsValueApi;
  attach(arg0: unknown, arg1: unknown): unknown;
  detach(arg0: unknown, arg1: unknown): unknown;
  name: string;
}

export interface TransportPluginsValue2 {
  _include(arg0: unknown): unknown;
  _optionsOverrides: TransportPluginsValue2OptionsOverrides;
  _processRequest(arg0: unknown): unknown;
  _uriTransformer?: unknown;
  attach(arg0: unknown, arg1: unknown): unknown;
  detach(arg0: unknown, arg1: unknown): unknown;
  name: string;
}

export interface TransportPluginsValue2OptionsOverrides {
  headers: Record<string, string>;
}

export interface TransportPluginsValueApi {
  getConnectionInfo(): Promise<TransportPluginsValueApiConnectionInfo>;
  hasConnectionInfo(): boolean;
}

export interface TransportPluginsValueApiConnectionInfo {
  id: string;
  plugin: string;
  uri: string;
}

export interface TransportPluginsValueDealer {
  _closeBeforeEventsRejector(): unknown;
  _connected: boolean;
  _connectionId: string;
  _connectionURI: string;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _endpoint: string;
  _handleClose(arg0: unknown): unknown;
  _handleDisconnectBeforeEvents(arg0: unknown): unknown;
  _handleError(arg0: unknown): unknown;
  _handleMessage(arg0: unknown): unknown;
  _handleOpen(arg0: unknown): unknown;
  _heartbeatTimeout: number;
  _heartbeatTimeoutToken: number;
  _heartbeatToken: number;
  _lastPingDeferred: null;
  _listeners: TransportPluginsValueDealerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onHeartbeatError(): unknown;
  _onHeartbeatSuccess(): unknown;
  _parseMessage(arg0: unknown): unknown;
  _prepareConnectionId(arg0: unknown): unknown;
  _reply(arg0: unknown, arg1: unknown): unknown;
  _socket: TransportPluginsValueDealerSocket;
  _startHeartbeat(arg0: unknown): unknown;
  _stopHeartbeat(): unknown;
  _waitingForConnectionId: boolean;
  _WebSocket(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  authenticate(arg0: unknown): unknown;
  connect(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  disconnect(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getConnectionId(): Promise<string>;
  getConnectionInfo(): Promise<TransportPluginsValueDealerConnectionInfo>;
  hasConnectionId(): boolean;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  ping(): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface TransportPluginsValueDealerConnectionInfo {
  id: string;
  uri: string;
}

export interface TransportPluginsValueDealerListeners {
  connection_id: Array<TransportPluginsValueDealerListenersConnectionIdItem>;
  disconnected: Array<TransportPluginsValueDealerListenersDisconnectedItem>;
  error: Array<TransportPluginsValueDealerListenersErrorItem>;
  message: Array<TransportPluginsValueDealerListenersMessageItem>;
  request: Array<TransportPluginsValueDealerListenersRequestItem>;
}

export interface TransportPluginsValueDealerListenersConnectionIdItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValueDealerListenersDisconnectedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValueDealerListenersErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValueDealerListenersMessageItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValueDealerListenersRequestItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface TransportPluginsValueDealerSocket {
  addEventListener(arg0: unknown, arg1: unknown): unknown;
  readonly binaryType: string;
  readonly bufferedAmount: number;
  close(): unknown;
  readonly CLOSED: number;
  readonly CLOSING: number;
  readonly CONNECTING: number;
  dispatchEvent(arg0: unknown): unknown;
  readonly extensions: string;
  onclose(arg0: unknown): unknown;
  onerror(): unknown;
  onmessage(arg0: unknown): unknown;
  onopen(): unknown;
  readonly OPEN: number;
  readonly protocol: string;
  readonly readyState: number;
  removeEventListener(arg0: unknown, arg1: unknown): unknown;
  send(arg0: unknown): unknown;
  readonly url: string;
  when(arg0: unknown): unknown;
}

export interface TransportStateAwareListeners {
  authenticated: Array<unknown>;
  connected: Array<unknown>;
  connection_id: Array<unknown>;
  transport_authenticate: Array<unknown>;
  transport_connect: Array<unknown>;
}

export interface TransportStateAwareOperationMetrics {
  authenticated: TransportStateAwareOperationMetricsAuthenticated;
}

export interface TransportStateAwareOperationMetricsAuthenticated {
  end_time: number;
  start_time: number;
}

export interface TransportStateAwareRunners {
  authenticated: null;
  connected: null;
  connection_id: null;
  transport_authenticate: null;
  transport_connect: null;
}

export interface TransportXHR {
  readonly __esModule: boolean;
  request(arg0: unknown): unknown;
}

export interface UBIAppStateMonitor {
  _currentAppState: UBIAppStateMonitorCurrentAppState;
  _isInBackground: boolean;
  addNewPage(arg0: unknown, arg1: unknown): unknown;
  backgroundedPages: Array<unknown>;
  backgroundPage: null;
  beforeMutationSnapshot: null;
  readonly currentAppState: UBIAppStateMonitorCurrentAppState;
  displacedMainPage: null;
  endTrackingPage(arg0: unknown): unknown;
  executeCommands(arg0: unknown): unknown;
  generateId(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  getEventMetadata(arg0: unknown): unknown;
  getInstanceId(arg0: unknown): unknown;
  handlePresentationUpdate(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  readonly isInBackground: boolean;
  lastPrimaryPresentationId: null;
  lastRemovedPrimaryPage: null;
  onStateChange(arg0: unknown): unknown;
  pageEventMetadata: Map<unknown, unknown>;
  pageInstances: Map<unknown, unknown>;
  pageVisitLogger: UBIAppStateMonitorPageVisitLogger;
  pendingRegeneration: boolean;
  recentlyRemovedPages: Array<unknown>;
  recentlyUpdatedPages: Array<unknown>;
  regenerateAppStateId(): unknown;
  restoreDisplacedMainPage(arg0: unknown): unknown;
  scheduleRegeneration(): unknown;
  startTrackingPage(arg0: unknown, arg1: unknown): unknown;
  transitionToBackground(arg0: unknown): unknown;
  transitionToForeground(): unknown;
}

export interface UBIAppStateMonitorCurrentAppState {
  activePages: Record<string, unknown>;
  id: string;
  previousAppStateId: null;
  timestamp: number;
}

export interface UBIAppStateMonitorPageVisitLogger {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  authenticationProvider: UBIAppStateMonitorPageVisitLoggerAuthenticationProvider;
  eventSender: EventSender;
  logPageVisitChange(arg0: unknown): unknown;
  logPageVisitEnd(arg0: unknown): unknown;
  logPageVisitStart(arg0: unknown): unknown;
}

export interface UBIAppStateMonitorPageVisitLoggerAppInstanceProvider {
  adoptAppInstance(arg0: unknown, arg1: unknown): unknown;
  cached: UBIAppStateMonitorPageVisitLoggerAppInstanceProviderCached;
  clear(): unknown;
  getAppInstanceInfo(): UBIAppStateMonitorPageVisitLoggerAppInstanceProviderCached;
  incrementAppVisitIndex(): unknown;
  initializeIfNeeded(): unknown;
  persist(arg0: unknown): unknown;
  reset(): unknown;
  storageManager: UBIAppStateMonitorPageVisitLoggerAppInstanceProviderStorageManager;
}

export interface UBIAppStateMonitorPageVisitLoggerAppInstanceProviderCached {
  appInstanceId: string;
  appVisitIndex: number;
}

export interface UBIAppStateMonitorPageVisitLoggerAppInstanceProviderStorageManager {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  getStorageType(): string;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  storageAdapter: UBIAppStateMonitorPageVisitLoggerAppInstanceProviderStorageManagerStorageAdapter;
}

export interface UBIAppStateMonitorPageVisitLoggerAppInstanceProviderStorageManagerStorageAdapter {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  items: Map<string, string>;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
}

export interface UBIAppStateMonitorPageVisitLoggerAuthenticationProvider {
  isAuthenticated(): boolean;
}

export interface UBILogger {
  _events: UBILoggerEvents;
  appInstanceManager: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  consumedDeepLinkNavigationReasons: Set<unknown>;
  consumeDeepLinkNavigationReason(arg0: unknown, arg1: unknown): unknown;
  currentLocationProviderByChain: Record<
    string,
    | UBILoggerCurrentLocationProviderByChainValue
    | UBILoggerCurrentLocationProviderByChainValue2
    | UBILoggerCurrentLocationProviderByChainValue3
    | UBILoggerCurrentLocationProviderByChainValue4
  >;
  decorateUrlWithUBIContext(arg0: unknown, arg1: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  formatUiNavigateEvent(arg0: unknown): unknown;
  getContextualActionSourcePaths(): unknown;
  getEvents(): UBILoggerEvents;
  getInteractionId(arg0: unknown): unknown;
  getLastLoggedLocationByChain(arg0: unknown): unknown;
  getNavigateInteractionId(arg0: unknown): unknown;
  getNavigationDirection(arg0: unknown, arg1: unknown): unknown;
  getPageTransitionLoggerByChain(arg0: unknown): unknown;
  getUBIContextToken(arg0: unknown, arg1: unknown): unknown;
  incrementAppVisitIndex(): unknown;
  lastInteractionContext?: unknown;
  lastLocationKey: string;
  lastLoggedLocationByChain: Record<string, unknown>;
  locationKeys: Array<string>;
  logImpression(arg0: unknown): unknown;
  logImpressionSegment(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  logImpressionV2(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  logInteraction(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logPageTransition(arg0: unknown, arg1: unknown): unknown;
  pageTransitionLoggerByChain: Record<
    string,
    | UBILoggerPageTransitionLoggerByChainValue
    | UBILoggerPageTransitionLoggerByChainValue2
    | UBILoggerPageTransitionLoggerByChainValue3
    | UBILoggerPageTransitionLoggerByChainValue4
  >;
  resetAppInstance(): unknown;
  setLastLoggedLocationByChain(arg0: unknown, arg1: unknown): unknown;
  shouldLogPageTransition: Record<string, boolean>;
  ubiLogger: UBILoggerUbiLogger;
}

export interface UBILoggerCurrentLocationProviderByChainValue {
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  getLocation(): UBILoggerCurrentLocationProviderByChainValueLocation;
  getNavigationalRoot(): null;
  getPageId(): string;
  getPageInstanceId(): string;
  getPagePresentationId(): null;
  getPageUri(): null;
  getPathName(): null;
  isValidLocation(): boolean;
  setLocation(arg0: unknown): unknown;
  setPageInstanceId(arg0: unknown): unknown;
  storageManager: UBILoggerCurrentLocationProviderByChainValueStorageManager;
}

export interface UBILoggerCurrentLocationProviderByChainValue2 {
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  getLocation(): UBILoggerCurrentLocationProviderByChainValueLocation;
  getNavigationalRoot(): null;
  getPageId(): string;
  getPageInstanceId(): string;
  getPagePresentationId(): null;
  getPageUri(): null;
  getPathName(): null;
  isValidLocation(): boolean;
  setLocation(arg0: unknown): unknown;
  setPageInstanceId(arg0: unknown): unknown;
  storageManager: UBIAppStateMonitorPageVisitLoggerAppInstanceProviderStorageManager;
}

export interface UBILoggerCurrentLocationProviderByChainValue3 {
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  getLocation(): null;
  getNavigationalRoot(): null;
  getPageId(): null;
  getPageInstanceId(): null;
  getPagePresentationId(): null;
  getPageUri(): null;
  getPathName(): null;
  isValidLocation(): boolean;
  setLocation(arg0: unknown): unknown;
  setPageInstanceId(arg0: unknown): unknown;
  storageManager: UBILoggerCurrentLocationProviderByChainValue3StorageManager;
}

export interface UBILoggerCurrentLocationProviderByChainValue3StorageManager {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  getStorageType(): string;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  storageAdapter: UBILoggerCurrentLocationProviderByChainValue3StorageManagerStorageAdapter;
}

export interface UBILoggerCurrentLocationProviderByChainValue3StorageManagerStorageAdapter {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  items: Map<unknown, unknown>;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
}

export interface UBILoggerCurrentLocationProviderByChainValue4 {
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  getLocation(): UBILoggerCurrentLocationProviderByChainValueLocation;
  getNavigationalRoot(): null;
  getPageId(): string;
  getPageInstanceId(): string;
  getPagePresentationId(): null;
  getPageUri(): null;
  getPathName(): null;
  isValidLocation(): boolean;
  setLocation(arg0: unknown): unknown;
  setPageInstanceId(arg0: unknown): unknown;
  storageManager: UBILoggerCurrentLocationProviderByChainValue4StorageManager;
}

export interface UBILoggerCurrentLocationProviderByChainValue4StorageManager {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  getStorageType(): string;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  storageAdapter: UBILoggerCurrentLocationProviderByChainValue4StorageManagerStorageAdapter;
}

export interface UBILoggerCurrentLocationProviderByChainValue4StorageManagerStorageAdapter {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  items: Map<string, string>;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
}

export interface UBILoggerCurrentLocationProviderByChainValueErrorReporter {
  captureException(arg0: unknown, arg1: unknown): unknown;
  captureMessage(arg0: unknown, arg1: unknown): unknown;
}

export interface UBILoggerCurrentLocationProviderByChainValueLocation {
  isInForeground: boolean;
  navigationalRoot: null;
  navigationReason: string;
  pageId: string;
  pageInstanceId: string;
  pageUri: null;
  pathName: null;
  referrerId: null;
}

export interface UBILoggerCurrentLocationProviderByChainValueStorageManager {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  getStorageType(): string;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
  storageAdapter: UBILoggerCurrentLocationProviderByChainValueStorageManagerStorageAdapter;
}

export interface UBILoggerCurrentLocationProviderByChainValueStorageManagerStorageAdapter {
  clear(): unknown;
  getItem(arg0: unknown): unknown;
  items: Map<string, string>;
  removeItem(arg0: unknown): unknown;
  setItem(arg0: unknown, arg1: unknown): unknown;
}

export interface UBILoggerEvents {
  _emitter: UBILoggerEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UBILoggerEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: Record<string, unknown>;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface UBILoggerEventsEmitterMetaListeners {
  add: Record<string, unknown>;
  remove: Record<string, unknown>;
}

export interface UBILoggerPageTransitionLoggerByChainValue {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  backgroundMonitor: null;
  clearUBIContext(): unknown;
  consumePendingNavigation(): unknown;
  currentLocationProvider: UBILoggerCurrentLocationProviderByChainValue;
  decorateUrlWithUBIContext(arg0: unknown, arg1: unknown): unknown;
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  generatePageInstanceId(): unknown;
  getUBIContextToken(arg0: unknown): unknown;
  handleBackgroundTransition(): unknown;
  handleForegroundTransition(): unknown;
  lastLocation: null;
  logBackgroundTransition(): unknown;
  logClientStart(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logForegroundTransition(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logPageTransitionTriggeredByReason(arg0: unknown): unknown;
  logPageView(arg0: unknown, arg1: unknown): unknown;
  logSyntheticPageTransition(arg0: unknown): unknown;
  navigationCompleted(arg0: unknown, arg1: unknown): unknown;
  navigationRequested(arg0: unknown): unknown;
  pageTransitionManager: UBILoggerPageTransitionLoggerByChainValuePageTransitionManager;
  pendingUbiContext: null;
  restoreContextFromUrl(): unknown;
  setUBIContextFromToken(arg0: unknown): unknown;
  stalenessThresholdMs: number;
  storageManager?: unknown;
  toPrevPageInfo(arg0: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue2 {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  backgroundMonitor: null;
  clearUBIContext(): unknown;
  consumePendingNavigation(): unknown;
  currentLocationProvider: UBILoggerCurrentLocationProviderByChainValue2;
  decorateUrlWithUBIContext(arg0: unknown, arg1: unknown): unknown;
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  generatePageInstanceId(): unknown;
  getUBIContextToken(arg0: unknown): unknown;
  handleBackgroundTransition(): unknown;
  handleForegroundTransition(): unknown;
  lastLocation: null;
  logBackgroundTransition(): unknown;
  logClientStart(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logForegroundTransition(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logPageTransitionTriggeredByReason(arg0: unknown): unknown;
  logPageView(arg0: unknown, arg1: unknown): unknown;
  logSyntheticPageTransition(arg0: unknown): unknown;
  navigationCompleted(arg0: unknown, arg1: unknown): unknown;
  navigationRequested(arg0: unknown): unknown;
  pageTransitionManager: UBILoggerPageTransitionLoggerByChainValue2PageTransitionManager;
  pendingUbiContext: null;
  restoreContextFromUrl(): unknown;
  setUBIContextFromToken(arg0: unknown): unknown;
  stalenessThresholdMs: number;
  storageManager?: unknown;
  toPrevPageInfo(arg0: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue2PageTransitionManager {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  authenticationProvider: UBILoggerPageTransitionLoggerByChainValuePageTransitionManagerAuthenticationProvider;
  eventSender: EventSender;
  flowIdProvider?: unknown;
  logClientStarted(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue3 {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  backgroundMonitor: null;
  clearUBIContext(): unknown;
  consumePendingNavigation(): unknown;
  currentLocationProvider: UBILoggerCurrentLocationProviderByChainValue3;
  decorateUrlWithUBIContext(arg0: unknown, arg1: unknown): unknown;
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  generatePageInstanceId(): unknown;
  getUBIContextToken(arg0: unknown): unknown;
  handleBackgroundTransition(): unknown;
  handleForegroundTransition(): unknown;
  lastLocation: null;
  logBackgroundTransition(): unknown;
  logClientStart(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logForegroundTransition(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logPageTransitionTriggeredByReason(arg0: unknown): unknown;
  logPageView(arg0: unknown, arg1: unknown): unknown;
  logSyntheticPageTransition(arg0: unknown): unknown;
  navigationCompleted(arg0: unknown, arg1: unknown): unknown;
  navigationRequested(arg0: unknown): unknown;
  pageTransitionManager: UBILoggerPageTransitionLoggerByChainValue3PageTransitionManager;
  pendingUbiContext: null;
  restoreContextFromUrl(): unknown;
  setUBIContextFromToken(arg0: unknown): unknown;
  stalenessThresholdMs: number;
  storageManager?: unknown;
  toPrevPageInfo(arg0: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue3PageTransitionManager {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  authenticationProvider: UBILoggerPageTransitionLoggerByChainValuePageTransitionManagerAuthenticationProvider;
  eventSender: EventSender;
  flowIdProvider?: unknown;
  logClientStarted(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue4 {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  backgroundMonitor: null;
  clearUBIContext(): unknown;
  consumePendingNavigation(): unknown;
  currentLocationProvider: UBILoggerCurrentLocationProviderByChainValue4;
  decorateUrlWithUBIContext(arg0: unknown, arg1: unknown): unknown;
  errorReporter: UBILoggerCurrentLocationProviderByChainValueErrorReporter;
  generatePageInstanceId(): unknown;
  getUBIContextToken(arg0: unknown): unknown;
  handleBackgroundTransition(): unknown;
  handleForegroundTransition(): unknown;
  lastLocation: null;
  logBackgroundTransition(): unknown;
  logClientStart(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logForegroundTransition(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logPageTransitionTriggeredByReason(arg0: unknown): unknown;
  logPageView(arg0: unknown, arg1: unknown): unknown;
  logSyntheticPageTransition(arg0: unknown): unknown;
  navigationCompleted(arg0: unknown, arg1: unknown): unknown;
  navigationRequested(arg0: unknown): unknown;
  pageTransitionManager: UBILoggerPageTransitionLoggerByChainValue4PageTransitionManager;
  pendingUbiContext: null;
  restoreContextFromUrl(): unknown;
  setUBIContextFromToken(arg0: unknown): unknown;
  stalenessThresholdMs: number;
  storageManager?: unknown;
  toPrevPageInfo(arg0: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValue4PageTransitionManager {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  authenticationProvider: UBILoggerPageTransitionLoggerByChainValuePageTransitionManagerAuthenticationProvider;
  eventSender: EventSender;
  flowIdProvider?: unknown;
  logClientStarted(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValuePageTransitionManager {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  authenticationProvider: UBILoggerPageTransitionLoggerByChainValuePageTransitionManagerAuthenticationProvider;
  eventSender: EventSender;
  flowIdProvider?: unknown;
  logClientStarted(arg0: unknown): unknown;
  logNavigation(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface UBILoggerPageTransitionLoggerByChainValuePageTransitionManagerAuthenticationProvider {
  isAuthenticated(): boolean;
}

export interface UBILoggerUbiLogger {
  authenticationProvider: UBILoggerUbiLoggerAuthenticationProvider;
  autoRequestNavigation(arg0: unknown, arg1: unknown): unknown;
  contextualProviders: UBILoggerUbiLoggerContextualProviders;
  currentLocationProvider: UBILoggerCurrentLocationProviderByChainValue2;
  eventSender: EventSender;
  getContextualInfo(): UBILoggerUbiLoggerContextualInfo;
  logAuthImpression(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  logAuthInteraction(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  logImpression(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown;
  logImpressionSegment(arg0: unknown, arg1: unknown): unknown;
  logInteraction(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  logNonAuthImpression(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  logNonAuthInteraction(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  pageTransitionLogger?: unknown;
}

export interface UBILoggerUbiLoggerAuthenticationProvider {
  isAuthenticated(): boolean;
}

export interface UBILoggerUbiLoggerContextualInfo {
  appInstanceId: string;
  appVisitIndex: number;
  flowId?: unknown;
  playbackId: string;
  playContextUri: string;
}

export interface UBILoggerUbiLoggerContextualProviders {
  appInstanceProvider: UBIAppStateMonitorPageVisitLoggerAppInstanceProvider;
  playbackIdProvider: UBILoggerUbiLoggerContextualProvidersPlaybackIdProvider;
  playContextUriProvider: UBILoggerUbiLoggerContextualProvidersPlayContextUriProvider;
}

export interface UBILoggerUbiLoggerContextualProvidersPlaybackIdProvider {
  getPlaybackId(): string;
}

export interface UBILoggerUbiLoggerContextualProvidersPlayContextUriProvider {
  getPlayContextUri(): string;
}

export interface UBIPageManager {
  _isInForeground: boolean;
  appStateMonitor: UBIAppStateMonitor;
  attach(arg0: unknown, arg1: unknown): unknown;
  attachFocusListeners(arg0: unknown, arg1: unknown): unknown;
  backgroundMonitorIfUnfocused(): unknown;
  createFallbackPage(arg0: unknown): unknown;
  createPage(arg0: unknown, arg1: unknown): unknown;
  detach(arg0: unknown): unknown;
  doc: unknown;
  dropBackgroundedPage(arg0: unknown): unknown;
  endOrphanedMainPages(): unknown;
  findBackgroundPage(): unknown;
  getBackgroundVisitId(): unknown;
  handleFocusChange(arg0: unknown): unknown;
  handles: Set<unknown>;
  readonly isInForeground: boolean;
  readFocusIfIdle(): unknown;
  startPage(arg0: unknown, arg1: unknown): unknown;
  transitionMonitorToBackground(): unknown;
  ubiLogger: UBILogger;
}

export interface UpdateAPISuperConnectClient {
  checkSandboxStatus(arg0: unknown, arg1: unknown): unknown;
  checkStudioInstalled(arg0: unknown, arg1: unknown): unknown;
  getKeepAwakeStatus(arg0: unknown, arg1: unknown): unknown;
  getOrchestratorToken(arg0: unknown, arg1: unknown): unknown;
  getVersions(arg0: unknown, arg1: unknown): unknown;
  installStudio(arg0: unknown, arg1: unknown): unknown;
  openStudio(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  resolvePermission(arg0: unknown, arg1: unknown): unknown;
  runSandboxSetup(arg0: unknown, arg1: unknown): unknown;
  subscribePermissionRequests(arg0: unknown, arg1: unknown): unknown;
  subscribeStudioInstallStatus(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface UpdateAPIUpdateClient {
  applyUpdate(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribeStatus(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  triggerDownload(arg0: unknown, arg1: unknown): unknown;
}

export interface UpdateAPIVersionClient {
  getVersionInfo(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
}

export interface UpdateAPIVersionInfo {
  cefVersion: string;
  containerBuildType: string;
  containerPlatform: string;
  containerVersion: string;
  saveToSpotifyVersion: string;
  superConnectVersion: string;
  uiVersion: string;
}

export interface UpdateArtistViewItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdateContextProgressItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem10 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem11 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem12 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem13 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem14 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem15 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem16 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem17 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem18 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem19 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem20 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem21 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem22 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem23 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem24 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem25 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem26 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem27 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem28 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem29 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem30 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem31 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem32 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem33 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem34 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem35 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem36 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem37 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem38 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem39 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem40 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem41 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem42 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem43 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem44 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem45 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem46 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem47 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem48 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem49 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem5 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem50 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem51 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem52 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem53 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem54 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem55 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem56 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem57 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem58 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem59 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem6 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem60 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem61 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem62 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem63 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem64 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem65 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdateContextProgressItem7 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem8 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextProgressItem9 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateContextualBanItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdateCuratedItemItem {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateCuratedItemItem2 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateCuratedItemItem3 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateCuratedItemItem4 {
  listener(arg0: unknown): unknown;
  options: OfflineAPIEventsEmitterListenersUpdateAvailabilityItemOptions;
}

export interface UpdateCuratedItemItem5 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdatePinErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdateTotalProgressItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UpdateTotalProgressItem2 {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface UploadRequestFailedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface UserAPILoginClient {
  approveConnectLogin(arg0: unknown, arg1: unknown): unknown;
  clearAllStoredCredentials(arg0: unknown, arg1: unknown): unknown;
  clearSwitchTarget(arg0: unknown, arg1: unknown): unknown;
  getSessionState(arg0: unknown, arg1: unknown): unknown;
  getStoredAccounts(arg0: unknown, arg1: unknown): unknown;
  getSwitchTarget(arg0: unknown, arg1: unknown): unknown;
  loginWithAccounts(arg0: unknown, arg1: unknown): unknown;
  loginWithConnect(arg0: unknown, arg1: unknown): unknown;
  loginWithQRCode(arg0: unknown, arg1: unknown): unknown;
  loginWithStoredCredentials(arg0: unknown, arg1: unknown): unknown;
  logout(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  removeStoredAccount(arg0: unknown, arg1: unknown): unknown;
  saveCurrentCredentials(arg0: unknown, arg1: unknown): unknown;
  setSwitchTarget(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface UserAPIProfileServiceClient {
  changeDisplayName(arg0: unknown, arg1: unknown): unknown;
  getProfiles(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  subscribeToProfiles(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface VideoAPICapabilities {
  hasPipSupport: boolean;
  hasSubtitleSupport: boolean;
}

export interface VideoAPIConnectVolumeService {
  localVolume(arg0: unknown, arg1: unknown): unknown;
  onEnablingLocalPlayback(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  transport: EsperantoTransport;
  volume(arg0: unknown, arg1: unknown): unknown;
  volumeDown(arg0: unknown, arg1: unknown): unknown;
  volumeSet(arg0: unknown, arg1: unknown): unknown;
  volumeUp(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIEvents {
  _emitter: VideoAPIEventsEmitter;
  addListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface VideoAPIEventsEmitter {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIEventsEmitterListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface VideoAPIEventsEmitterListeners {
  picture_in_picture_changed: Array<InPictureChangedItem>;
  subtitle_languages_changed: Array<SubtitleLanguagesChangedItem>;
  subtitle_preferred_language_changed: Array<PreferredLanguageChangedItem>;
}

export interface VideoAPILastQualityState {
  available: Array<unknown>;
  current: null;
  selected: string;
}

export interface VideoAPIPendingEventsService {
  addPendingEvent(arg0: unknown, arg1: unknown): unknown;
  commitPendingEvent(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  replacePendingEvent(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface VideoAPIPlayer {
  _autoActivateElement: boolean;
  _awaitFinalTracking(): Promise<unknown>;
  _destroyed: boolean;
  _destroyPromise: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _emitStateChanged(): unknown;
  _init(): unknown;
  _listeners: VideoAPIPlayerListeners;
  _listPlayer: VideoAPIPlayerListPlayer;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onBeforeOnlineDisconnect(arg0: unknown): unknown;
  _playerPromise: Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromise>;
  _publicTransport: VideoAPIPlayerPublicTransport;
  _trackingOutstanding: boolean;
  _transport: Transport;
  activateElement(): unknown;
  activateSubtitleEvents(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateSubtitleEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): Promise<null>;
  getCurrentState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getMediaConfig(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getPlayerVisibility(): Promise<boolean>;
  getSeekPanels(): Promise<null>;
  getState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getSubtitleLanguages(): Promise<Array<unknown>>;
  getVideoProfiles(): Promise<Array<unknown>>;
  getVolume(): Promise<number>;
  hideSubtitles(): unknown;
  nextTrack(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): unknown;
  playList(arg0: unknown, arg1: unknown): unknown;
  playTracks(arg0: unknown, arg1: unknown): unknown;
  preloadTrack(arg0: unknown): unknown;
  previousTrack(): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  resolveTrack(arg0: unknown, arg1: unknown): unknown;
  resume(): unknown;
  seek(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPlayerVisibility(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  showSubtitles(): unknown;
  stop(): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIPlayerListeners {
  BEFORE_PLAYER_LOAD: Array<BEFOREPLAYERLOADItem>;
  CLEARED: Array<VideoAPIPlayerListenersCLEAREDItem>;
  DURATION_CHANGED: Array<VideoAPIPlayerListenersDURATIONCHANGEDItem>;
  ERROR: Array<VideoAPIPlayerListenersERRORItem>;
  LIST_CHANGED: Array<VideoAPIPlayerListenersLISTCHANGEDItem>;
  MUTED_CHANGED: Array<VideoAPIPlayerListenersMUTEDCHANGEDItem>;
  PAUSED: Array<VideoAPIPlayerListenersPAUSEDItem | VideoAPIPlayerListenersPAUSEDItem2>;
  PLAYER_INITIALIZATION_DONE: Array<PLAYERINITIALIZATIONDONEItem>;
  PLAYER_INITIALIZATION_FAILED: Array<PLAYERINITIALIZATIONFAILEDItem>;
  PLAYING: Array<VideoAPIPlayerListenersPLAYINGItem | VideoAPIPlayerListenersPLAYINGItem2>;
  PLAYING_PROFILE_CHANGED: Array<PLAYINGPROFILECHANGEDItem>;
  POSITION_CHANGED: Array<
    VideoAPIPlayerListenersPOSITIONCHANGEDItem | VideoAPIPlayerListenersPOSITIONCHANGEDItem2
  >;
  PROGRESS: Array<VideoAPIPlayerListenersPROGRESSItem | VideoAPIPlayerListenersPROGRESSItem2>;
  REBUFFERING_END: Array<VideoAPIPlayerListenersREBUFFERINGENDItem>;
  REBUFFERING_START: Array<VideoAPIPlayerListenersREBUFFERINGSTARTItem>;
  SEEK_PANELS_LOADED: Array<SEEKPANELSLOADEDItem>;
  SEEKING: Array<VideoAPIPlayerListenersSEEKINGItem>;
  SPEED_CHANGED: Array<VideoAPIPlayerListenersSPEEDCHANGEDItem>;
  STATE_CHANGED: Array<
    | VideoAPIPlayerListenersSTATECHANGEDItem
    | VideoAPIPlayerListenersSTATECHANGEDItem2
    | VideoAPIPlayerListenersSTATECHANGEDItem3
  >;
  STOPPED: Array<VideoAPIPlayerListenersSTOPPEDItem | VideoAPIPlayerListenersSTOPPEDItem2>;
  TRACK_ENDED: Array<VideoAPIPlayerListenersTRACKENDEDItem>;
  TRACK_LOADED: Array<VideoAPIPlayerListenersTRACKLOADEDItem>;
  TRACKING_DATA_CREATED: Array<TRACKINGDATACREATEDItem>;
  TRACKING_DATA_FINALIZED: Array<TRACKINGDATAFINALIZEDItem>;
  VIDEO_SURFACE_CHANGED: Array<VIDEOSURFACECHANGEDItem>;
  VIDEO_VISIBILITY_CHANGED: Array<VIDEOVISIBILITYCHANGEDItem>;
  VOLUME_CHANGED: Array<VideoAPIPlayerListenersVOLUMECHANGEDItem>;
}

export interface VideoAPIPlayerListenersCLEAREDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersDURATIONCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersERRORItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersLISTCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersMUTEDCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPAUSEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPAUSEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPLAYINGItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPLAYINGItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPOSITIONCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPOSITIONCHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPROGRESSItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersPROGRESSItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersREBUFFERINGENDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersREBUFFERINGSTARTItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSEEKINGItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSPEEDCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSTATECHANGEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSTATECHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSTATECHANGEDItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSTOPPEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersSTOPPEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersTRACKENDEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersTRACKLOADEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListenersVOLUMECHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayer {
  _attachPlayerEvents(arg0: unknown): unknown;
  _changeTrack(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _currentSeqId: number;
  _currentTrack: null;
  _currentTrackOptions: null;
  _destroyPromise: null;
  _detachPlayerEvents(arg0: unknown): unknown;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _getPositionOffsetMs(): unknown;
  _getTrackPlayer(): unknown;
  _handleBeforeLoad(arg0: unknown): unknown;
  _handleCanPreload(): unknown;
  _handleCapped(arg0: unknown): unknown;
  _handleDurationChanged(arg0: unknown): unknown;
  _handleEnded(arg0: unknown): unknown;
  _handleError(arg0: unknown): unknown;
  _handleLoopRestart(arg0: unknown): unknown;
  _handlePaused(arg0: unknown): unknown;
  _handlePauseFulfilled(arg0: unknown): unknown;
  _handlePlayedThresholdReached(arg0: unknown): unknown;
  _handlePlayerInitError(arg0: unknown): unknown;
  _handlePlayerLoad(arg0: unknown): unknown;
  _handlePlaying(arg0: unknown): unknown;
  _handlePlayingProfileChanged(arg0: unknown): unknown;
  _handlePositionChanged(arg0: unknown): unknown;
  _handleProgress(arg0: unknown): unknown;
  _handleResumeFulfilled(arg0: unknown): unknown;
  _handleSeeking(arg0: unknown): unknown;
  _handleSeekPanelsLoaded(arg0: unknown): unknown;
  _handleSpeedChanged(arg0: unknown): unknown;
  _handleTimeout(arg0: unknown): unknown;
  _handleTrackLoaded(arg0: unknown): unknown;
  _incrementSeqId(): unknown;
  _init(): unknown;
  _listeners: VideoAPIPlayerListPlayerListeners;
  _listErrorCount: number;
  _listPlayCount: number;
  _loadedList: null;
  _loadedOptions: null;
  _maxListErrors: number;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _performSeek(arg0: unknown, arg1: unknown): Promise<unknown>;
  _playerListeners(): unknown;
  _preloadUpcomingTrack(): unknown;
  _repeatMode: string;
  _replaceCurrentList(arg0: unknown): unknown;
  _seekOperationId: number;
  _setListIndex(arg0: unknown, arg1: unknown): Promise<unknown>;
  _setListOptions(arg0: unknown): unknown;
  _shuffled: boolean;
  _skippedStopPosition: null;
  _splitLoopPlaybackSession?: unknown;
  _stop(arg0: unknown, arg1: unknown): unknown;
  _stopPositionUpdateId: number;
  _trackPlayerPromise: VideoAPIPlayerListPlayerTrackPlayerPromise;
  _trackPlayerSource: Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromise>;
  _translateDuration(arg0: unknown): unknown;
  _translatePosition(arg0: unknown): unknown;
  _uid: number;
  _writeStopPosition(arg0: unknown): unknown;
  activateCueEvents(): unknown;
  activateElement(): unknown;
  adaptToElementSize(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  canChangeTrack(): Promise<boolean>;
  clear(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateCueEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): Promise<null>;
  getAudioProcessor(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioProcessor>;
  getCurrentBandwidth(): Promise<number>;
  getListConstants(): VideoAPIPlayerListPlayerListConstants;
  getLoadedList(): null;
  getLoadedOptions(): null;
  getMediaConfig(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getPlayerState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState>;
  getSeekPanels(): Promise<null>;
  getState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getStatistics(): Promise<null>;
  getSubtitleLanguages(): Promise<Array<unknown>>;
  getVideoSurface(): Promise<unknown>;
  getVideoVariants(): Promise<Array<unknown>>;
  getVolume(): Promise<number>;
  hideSubtitles(): unknown;
  load(arg0: unknown, arg1: unknown): unknown;
  next(arg0: unknown): Promise<unknown>;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  preloadTrack(arg0: unknown): unknown;
  previous(arg0: unknown): Promise<unknown>;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  resume(): unknown;
  seek(arg0: unknown): Promise<unknown>;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setRepeatMode(arg0: unknown): Promise<unknown>;
  setShuffle(arg0: unknown): Promise<unknown>;
  setStopPosition(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  showSubtitles(): unknown;
  stop(arg0: unknown): unknown;
  stopAndWaitForCleanup(arg0: unknown): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIPlayerListPlayerListConstants {
  FORBIDDEN: string;
  IGNORE: string;
  LIST_END: string;
  LIST_START: string;
  NULL_VALUE: string;
  PAUSE: string;
}

export interface VideoAPIPlayerListPlayerListeners {
  before_list_change: Array<BeforeListChangeItem>;
  before_next: Array<VideoAPIPlayerListPlayerListenersBeforeNextItem>;
  before_player_load: Array<BeforePlayerLoadItem>;
  before_previous: Array<VideoAPIPlayerListPlayerListenersBeforePreviousItem>;
  before_stop: Array<VideoAPIPlayerListPlayerListenersBeforeStopItem>;
  before_track_load: Array<BeforeTrackLoadItem>;
  buffering_end: Array<VideoAPIPlayerListPlayerListenersBufferingEndItem>;
  buffering_start: Array<VideoAPIPlayerListPlayerListenersBufferingStartItem>;
  cleared: Array<VideoAPIPlayerListPlayerListenersClearedItem>;
  content_initialized: Array<VideoAPIPlayerListPlayerListenersContentInitializedItem>;
  displayed_cues_changed: Array<DisplayedCuesChangedItem>;
  duration_changed: Array<
    | VideoAPIPlayerListPlayerListenersDurationChangedItem
    | VideoAPIPlayerListPlayerListenersDurationChangedItem2
  >;
  error: Array<
    VideoAPIPlayerListPlayerListenersErrorItem | VideoAPIPlayerListPlayerListenersErrorItem2
  >;
  error_sync: Array<VideoAPIPlayerListPlayerListenersErrorSyncItem>;
  first_bytes: Array<VideoAPIPlayerListPlayerListenersFirstBytesItem>;
  list_change: Array<VideoAPIPlayerListPlayerListenersListChangeItem>;
  list_ended: Array<VideoAPIPlayerListPlayerListenersListEndedItem>;
  list_player_pause_fulfilled: Array<PlayerPauseFulfilledItem>;
  list_player_resume_fulfilled: Array<PlayerResumeFulfilledItem>;
  max_list_errors_reached: Array<ListErrorsReachedItem>;
  media_playback_mode_changed: Array<PlaybackModeChangedItem | PlaybackModeChangedItem2>;
  muted_changed: Array<VideoAPIPlayerListPlayerListenersMutedChangedItem>;
  paused: Array<
    VideoAPIPlayerListPlayerListenersPausedItem | VideoAPIPlayerListPlayerListenersPausedItem2
  >;
  playback_speed_changed: Array<PlaybackSpeedChangedItem | PlaybackSpeedChangedItem2>;
  played_threshold_reached: Array<PlayedThresholdReachedItem>;
  player_autoplay_failed: Array<PlayerAutoplayFailedItem>;
  playing: Array<
    VideoAPIPlayerListPlayerListenersPlayingItem | VideoAPIPlayerListPlayerListenersPlayingItem2
  >;
  playing_profile_changed: Array<PlayingProfileChangedItem | PlayingProfileChangedItem2>;
  position_changed: Array<
    | VideoAPIPlayerListPlayerListenersPositionChangedItem
    | VideoAPIPlayerListPlayerListenersPositionChangedItem2
  >;
  progress: Array<
    VideoAPIPlayerListPlayerListenersProgressItem | VideoAPIPlayerListPlayerListenersProgressItem2
  >;
  rebuffering_end: Array<
    | VideoAPIPlayerListPlayerListenersRebufferingEndItem
    | VideoAPIPlayerListPlayerListenersRebufferingEndItem2
  >;
  rebuffering_start: Array<
    | VideoAPIPlayerListPlayerListenersRebufferingStartItem
    | VideoAPIPlayerListPlayerListenersRebufferingStartItem2
  >;
  released: Array<VideoAPIPlayerListPlayerListenersReleasedItem>;
  repeat_mode_changed: Array<RepeatModeChangedItem>;
  reporting_complete: Array<VideoAPIPlayerListPlayerListenersReportingCompleteItem>;
  reporting_creative_view: Array<ReportingCreativeViewItem>;
  reporting_error: Array<VideoAPIPlayerListPlayerListenersReportingErrorItem>;
  reporting_first_quartile: Array<ReportingFirstQuartileItem>;
  reporting_midpoint: Array<VideoAPIPlayerListPlayerListenersReportingMidpointItem>;
  reporting_pause: Array<VideoAPIPlayerListPlayerListenersReportingPauseItem>;
  reporting_resume: Array<VideoAPIPlayerListPlayerListenersReportingResumeItem>;
  reporting_start: Array<VideoAPIPlayerListPlayerListenersReportingStartItem>;
  reporting_third_quartile: Array<ReportingThirdQuartileItem>;
  seek_panels_loaded: Array<SeekPanelsLoadedItem>;
  seeking: Array<
    VideoAPIPlayerListPlayerListenersSeekingItem | VideoAPIPlayerListPlayerListenersSeekingItem2
  >;
  shuffle_changed: Array<VideoAPIPlayerListPlayerListenersShuffleChangedItem>;
  stalled: Array<VideoAPIPlayerListPlayerListenersStalledItem>;
  stopped: Array<VideoAPIPlayerListPlayerListenersStoppedItem>;
  subtitle_language_changed: Array<SubtitleLanguageChangedItem>;
  subtitle_languages_loaded: Array<SubtitleLanguagesLoadedItem>;
  subtitle_visibility_changed: Array<SubtitleVisibilityChangedItem>;
  track_ended: Array<VideoAPIPlayerListPlayerListenersTrackEndedItem>;
  track_loaded: Array<VideoAPIPlayerListPlayerListenersTrackLoadedItem>;
  track_timeout: Array<VideoAPIPlayerListPlayerListenersTrackTimeoutItem>;
  track_unplayable: Array<VideoAPIPlayerListPlayerListenersTrackUnplayableItem>;
  tracking_data_created: Array<TrackingDataCreatedItem | TrackingDataCreatedItem2>;
  tracking_data_finalized: Array<TrackingDataFinalizedItem | TrackingDataFinalizedItem2>;
  video_element_appended: Array<VideoElementAppendedItem>;
  video_element_removed: Array<VideoElementRemovedItem>;
  video_surface_changed: Array<VideoSurfaceChangedItem | VideoSurfaceChangedItem2>;
  video_visibility_changed: Array<VideoVisibilityChangedItem | VideoVisibilityChangedItem2>;
  volume_changed: Array<
    | VideoAPIPlayerListPlayerListenersVolumeChangedItem
    | VideoAPIPlayerListPlayerListenersVolumeChangedItem2
  >;
}

export interface VideoAPIPlayerListPlayerListenersBeforeNextItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersBeforePreviousItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersBeforeStopItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersBufferingEndItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersBufferingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersClearedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersContentInitializedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersDurationChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersDurationChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersErrorItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersErrorSyncItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersFirstBytesItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersListChangeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersListEndedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersMutedChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPausedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPausedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPlayingItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPlayingItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPositionChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersPositionChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersProgressItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersProgressItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersRebufferingEndItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersRebufferingEndItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersRebufferingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersRebufferingStartItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReleasedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingMidpointItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingPauseItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingResumeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersReportingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersSeekingItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersSeekingItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersShuffleChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersStalledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersStoppedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersTrackEndedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersTrackLoadedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersTrackTimeoutItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersTrackUnplayableItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersVolumeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerListenersVolumeChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromise {
  promise: Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromise>;
  reject(arg0: unknown): unknown;
  resolve(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromise {
  _abortController: null;
  _abrManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManager;
  _activeMimeTypes: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes;
  _adaptVideoBitrateBasedOnVisibility(): unknown;
  _addPlayerEvents(arg0: unknown): unknown;
  _allowMixedAVC1Codecs: boolean;
  _audioPlayerContainer?: unknown;
  _audioProcessor: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioProcessor;
  _audioResolver: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioResolver;
  _bufferManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManager;
  _cache: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseCache;
  _canPreloadEmitted: boolean;
  _checkKeySystemAccess(arg0: unknown): Promise<unknown>;
  _checkPlayingProfile(arg0: unknown, arg1: unknown): unknown;
  _cleanMediaKeys(arg0: unknown): unknown;
  _clearBufferOnSeek: boolean;
  _codecPriorities: StandalonePlayerCoordinatorAPICodecPriorities;
  _configureLoadingTimeout(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _createContent(arg0: unknown): Promise<unknown>;
  _createPlayer(arg0: unknown): unknown;
  _cubicVolume: boolean;
  _currentContent: null;
  _currentMediaPlaybackMode: null;
  _currentPlayingProfile: null;
  _defaultPlayerContainerEjector(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _defaultPlayerContainerInjector(arg0: unknown, arg1: unknown): unknown;
  _destroyed: boolean;
  _disableBufferingBeforeLicense: boolean;
  _disableCache: boolean;
  _disableLicensePrefetch: boolean;
  _disallowCodec(arg0: unknown): unknown;
  _disallowProfile?: unknown;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _emeManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManager;
  _emitEnded(): unknown;
  _emitEndedAtStopPositionIfReached(): unknown;
  _emitError(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  _emitReporting(arg0: unknown): unknown;
  _emitWarning(arg0: unknown, arg1: unknown): unknown;
  _enableAbrOnElementSize: boolean;
  _enableAbrOnVisibilityChange: boolean;
  _fatalOnNextError: boolean;
  _getCacheKey(arg0: unknown): unknown;
  _getContainerElement(arg0: unknown): unknown;
  _getContentPromise(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _getCurrentMediaQuality(): unknown;
  _getRebufferingLatency(): Promise<unknown>;
  _handleCanPlayThrough(arg0: unknown): unknown;
  _handleLoadedMetadata(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _handleLoadingComplete(arg0: unknown, arg1: unknown): unknown;
  _handleLoadingError(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  _handleLoopRestart(arg0: unknown): unknown;
  _init(): unknown;
  _isNativeLoopWrap(arg0: unknown, arg1: unknown): unknown;
  _isPlaying(): unknown;
  _isRebufferingTargetReached(): unknown;
  _isVideoVisible: boolean;
  _lastLoopRestartMonotonic: null;
  _lastReportedPlaybackSpeed: null;
  _lastReportedPosition: null;
  _licenseRequested: boolean;
  _licenseURLResolver: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolver;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListeners;
  _loadContent(arg0: unknown, arg1: unknown): unknown;
  _loaded: boolean;
  _loadingTimeout?: unknown;
  _loadMSEContent(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _loadURLContent(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _loopWrapSeekGuard: boolean;
  _measurePreloadWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _mediaConfig: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfig;
  _mediator: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediator;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _mutedExplicitlySet: boolean;
  _newBufferPerTrack: boolean;
  _newElementPerTrack: boolean;
  _newKeySystemAccessPerTrack?: unknown;
  _newMediaKeysPerTrack?: unknown;
  _onBufferError(arg0: unknown): unknown;
  _onBufferUpdateEnd(): unknown;
  _onCanPlay(): unknown;
  _onCanPlayThrough(): unknown;
  _onDurationChange(): unknown;
  _onEncrypted(arg0: unknown): unknown;
  _onEnded(): unknown;
  _onError(): unknown;
  _onFragmentFetched(arg0: unknown): unknown;
  _onLicenseRequestCapped(arg0: unknown): unknown;
  _onLicenseRequestError(arg0: unknown): unknown;
  _onLoadedData(): unknown;
  _onLoadedMetadata(): unknown;
  _onNavigatorOffline(): unknown;
  _onPageHide(): unknown;
  _onPause(): unknown;
  _onPlay(): unknown;
  _onPlayedThresholdReached(arg0: unknown): unknown;
  _onPlaying(): unknown;
  _onPlayingProfileChanged(arg0: unknown): unknown;
  _onProfileChanged(arg0: unknown): unknown;
  _onQuotaExceeded(): unknown;
  _onRateChange(): unknown;
  _onRequiresDuration(): unknown;
  _onSeeked(): unknown;
  _onSeeking(): unknown;
  _onSyntheticEnded(): unknown;
  _onTimeUpdate(): unknown;
  _onVideoResize(): unknown;
  _onVolumeChanged(): unknown;
  _onWaiting(): unknown;
  _pauseToken: number;
  _playabilityChecker: VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlayabilityChecker;
  _playbackSpeedRange: VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlaybackSpeedRange;
  _player: unknown;
  _playerActivated: boolean;
  _playerContainerManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlayerContainerManager;
  _playerSpeed: number;
  _playerVolume: number;
  _playId: number;
  _preferredBitrate: number;
  _preferredMediaPlaybackQuality: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes;
  _preinitMediaElement(): Promise<unknown>;
  _preloadingTracks: Record<string, unknown>;
  _preloadThreshold: number;
  _prepareMediaElement(arg0: unknown, arg1: unknown): Promise<unknown>;
  _rebuffering: boolean;
  _rebufferOnQuotaExceeded: boolean;
  _rebufferTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _recreateMediaElement(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  _removePlayerEvents(arg0: unknown): unknown;
  _requestLicense(arg0: unknown): Promise<unknown>;
  _seeking: boolean;
  _setAudioGain(arg0: unknown): unknown;
  _setPlaybackRate(): unknown;
  _setRebufferingState(arg0: unknown): unknown;
  _shouldNextErrorBeFatal(): unknown;
  _statistics: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseStatistics;
  _stopPosition: null;
  _stopPositionAllowed: boolean;
  _stopPositionEndedEmitted: boolean;
  _stopPositionUpdateId: number;
  _subtitleManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseSubtitleManager;
  _synthesizeEnded: boolean;
  _syntheticEndedToken: number;
  _tracker: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker;
  _transport: VideoAPIPlayerPublicTransport;
  _upcomingContent: null;
  _useResizeObserver: boolean;
  _videoPlayerContainer: string;
  _videoResolution?: unknown;
  _videoResolver: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoResolver;
  _videoStateCoalescer: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescer;
  _videoSurface?: unknown;
  _volumeCommandId: null;
  activateCueEvents(): unknown;
  activateElement(): unknown;
  adaptToElementSize(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  continueTrackingForLoop(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateCueEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): unknown;
  getAudioProcessor(): VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioProcessor;
  getCurrentBandwidth(): number;
  getKeySystemInfo(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigurationPromise>;
  getMediaConfig(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getMediaSource(): unknown;
  getPlaybackMetadataStore(): null;
  getPlayerPosition(): number;
  getPlayerState(): VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState;
  getSeekPanels(): null;
  getStatistics(): null;
  getSubtitleLanguages(): Array<unknown>;
  getVideoSurface(): unknown;
  getVideoVariants(): Array<unknown>;
  getVolume(): number;
  hideSubtitles(): unknown;
  load(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): Promise<unknown>;
  preload(arg0: unknown): Promise<unknown>;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  restartTrackingForLoop(arg0: unknown): unknown;
  resume(): Promise<unknown>;
  seek(arg0: unknown): unknown;
  setBackgrounded(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPreferredBitrate(arg0: unknown): unknown;
  setStopPosition(arg0: unknown): Promise<unknown>;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown, arg1: unknown): unknown;
  showSubtitles(): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManager {
  _overrideBitrate: number;
  _sharedEstimator: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimator;
  getBandwidthEstimate(): number;
  overrideBitrate(arg0: unknown): unknown;
  sample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimator {
  _currentBandwidth: number;
  _init(): unknown;
  _long: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimatorLong;
  _onConnectionChange(arg0: unknown): unknown;
  _setBandwidth(arg0: unknown): unknown;
  _short: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimatorShort;
  _totalBytes: number;
  clearSamples(): unknown;
  dispose(): unknown;
  getBandwidthEstimate(): number;
  reset(): unknown;
  sample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimatorLong {
  _estimate: number;
  _totalWeight: number;
  _weightingDecrease: number;
  getEstimate(): number;
  reset(): unknown;
  sample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimatorShort {
  _estimate: number;
  _totalWeight: number;
  _weightingDecrease: number;
  getEstimate(): number;
  reset(): unknown;
  sample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes {
  audio: string;
  video: string;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioProcessor {
  _audioContext: null;
  _buildNodePipeline(): unknown;
  _gainNode: null;
  _mediaElementSource: null;
  _nodes: Array<unknown>;
  _setMediaElementSource(arg0: unknown): unknown;
  destroy(): unknown;
  getAudioContext(): null;
  getPlayer(): null;
  resume(): unknown;
  setAudioGain(): unknown;
  setPlayer(arg0: unknown): unknown;
  suspend(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAudioResolver {
  _parseResponse(arg0: unknown, arg1: unknown): Promise<unknown>;
  _transport: VideoAPIPlayerPublicTransport;
  getCDNURL(arg0: unknown, arg1: unknown): unknown;
  getManifest(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManager {
  _bufferBehindTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _bufferedSegmentInfos: null;
  _bufferForTime(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _bufferTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _cachedBufferedSegmentInfo: null;
  _currentFillOperation: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListeners;
  _mediaSourceManager: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManager;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _trackBufferedSegment(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _trackBufferingProgress(arg0: unknown): unknown;
  _trackBufferURLs(arg0: unknown): unknown;
  _tracker: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker;
  abort(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  checkBufferHealth(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  dequeueUpdates(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  forceBuffer(arg0: unknown, arg1: unknown): unknown;
  getBufferedSegmentInfoForTime(arg0: unknown): unknown;
  getBufferTarget(): VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  getMediaSource(): unknown;
  injectInitSegment(arg0: unknown): Promise<unknown>;
  isPositionInCurrentFillRange(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  recreate(arg0: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setDuration(arg0: unknown): unknown;
  setPlayId(arg0: unknown): unknown;
  waitForCurrentFill(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget {
  audio: number;
  video: number;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListeners {
  append_error: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersAppendErrorItem>;
  quota_exceeded: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersQuotaExceededItem>;
  update_end: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersUpdateEndItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersAppendErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersQuotaExceededItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListenersUpdateEndItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManager {
  _abortUpdate(arg0: unknown): unknown;
  _appendUpdate(arg0: unknown): unknown;
  _currentInitSegments: Record<string, unknown>;
  _customSourceBufferParams: string;
  _destroySourceBuffers(): unknown;
  _disableBufferAbort: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _durationUpdate(arg0: unknown): unknown;
  _endUpdate(arg0: unknown): unknown;
  _init(): unknown;
  _isUpdating(): unknown;
  _lastBufferClearTime: number;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListeners;
  _mediaSource: unknown;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _mimeTypes: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes;
  _onSourceClose(): unknown;
  _onSourceOpen(): unknown;
  _onUpdateEnd(): unknown;
  _playId: number;
  _removeUpdate(arg0: unknown): unknown;
  _sourceBuffers: Record<string, unknown>;
  _updateQueue: Array<unknown>;
  abort(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  appendBufferData(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  dequeueUpdates(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  endOfStream(arg0: unknown): unknown;
  getMediaSource(): unknown;
  getPlayId(): number;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  recreate(arg0: unknown): unknown;
  remove(arg0: unknown, arg1: unknown): Promise<unknown>;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setDuration(arg0: unknown): Promise<unknown>;
  setPlayId(arg0: unknown): unknown;
  tryUpdate(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListeners {
  quota_exceeded: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersQuotaExceededItem>;
  source_close: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersSourceCloseItem>;
  source_open: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersSourceOpenItem>;
  update_end: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersUpdateEndItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersQuotaExceededItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersSourceCloseItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersSourceOpenItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListenersUpdateEndItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker {
  _checkPercentileThresholds(): unknown;
  _checkPlayedThreshold(): unknown;
  _deviceInfo: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _inheritLoadState(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _playbackHistory: Array<unknown>;
  _playbackMetadataStore: null;
  _playedThreshold: number;
  _playedThresholdReached: boolean;
  _quartileTrackingEvents: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerQuartileTrackingEvents;
  _trackingData: null;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  beginLoopIteration(arg0: unknown, arg1: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getMSPlayed(): number;
  getPlaybackMetadataStore(): null;
  getStallsInformation(): VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerStallsInformation;
  hasStartedPlaying(): boolean;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setActualDuration(arg0: unknown): unknown;
  setCalculatedDuration(arg0: unknown): unknown;
  setContentClass(arg0: unknown): unknown;
  setContentType(): unknown;
  setHadError(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setKeyLatency(arg0: unknown): unknown;
  setKeySystem(arg0: unknown): unknown;
  setKeySystemAccessRefreshLatency(arg0: unknown): unknown;
  setKeySystemImpl(arg0: unknown): unknown;
  setKeySystemInfoLatency(arg0: unknown): unknown;
  setKeySystemLabel(arg0: unknown): unknown;
  setLicenseGenerationLatency(arg0: unknown): unknown;
  setLicenseMessageLatency(arg0: unknown): unknown;
  setLicensePreparationLatency(arg0: unknown): unknown;
  setLicenseRequestLatency(arg0: unknown): unknown;
  setLicenseResponseLatency(arg0: unknown): unknown;
  setLicenseSessionLatency(arg0: unknown): unknown;
  setLicenseUpdateLatency(arg0: unknown): unknown;
  setManifestLatency(arg0: unknown): unknown;
  setManifestParseLatency(arg0: unknown): unknown;
  setMediaType(arg0: unknown): unknown;
  setMemoryCached(arg0: unknown): unknown;
  setPersistentCached(arg0: unknown): unknown;
  setPreloadWaitLatency(arg0: unknown): unknown;
  setProtected(arg0: unknown): unknown;
  setResolveLatency(arg0: unknown): unknown;
  settleLoopBoundary(arg0: unknown): unknown;
  setUrl(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  trackBufferLoadStart(): unknown;
  trackBufferURL(arg0: unknown, arg1: unknown): unknown;
  trackBytesDownloaded(arg0: unknown): unknown;
  trackCanPlayThrough(): unknown;
  trackDecodeGateAnchors(arg0: unknown, arg1: unknown): unknown;
  trackFirstAppendDone(): unknown;
  trackFirstBytesLatency(): unknown;
  trackFragment(arg0: unknown): unknown;
  trackHeadLatency(): unknown;
  trackInitialRebuffering(arg0: unknown): unknown;
  trackKeyReceived(): unknown;
  trackLoadDone(arg0: unknown): unknown;
  trackLoadedData(): unknown;
  trackLoadFailed(): unknown;
  trackLoadStart(arg0: unknown): unknown;
  trackLoopRestart(): unknown;
  trackMediaElementSetupDone(): unknown;
  trackMediaElementSetupStart(): unknown;
  trackMsStalled(arg0: unknown): unknown;
  trackNavigatorOffline(): unknown;
  trackOffline(): unknown;
  trackPaused(arg0: unknown): unknown;
  trackPlay(arg0: unknown, arg1: unknown): unknown;
  trackPlaying(arg0: unknown): unknown;
  trackPlayingProfileChanged(arg0: unknown): unknown;
  trackPlayLatency(): unknown;
  trackPositionChanged(arg0: unknown): unknown;
  trackProfileChanged(arg0: unknown): unknown;
  trackProgress(arg0: unknown, arg1: unknown): unknown;
  trackSeekRebuffering(arg0: unknown): unknown;
  trackSourceOpenWaitDone(): unknown;
  trackSourceOpenWaitStart(): unknown;
  trackSpeedChanged(arg0: unknown, arg1: unknown): unknown;
  trackStopped(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  trackStrategy(arg0: unknown): unknown;
  trackVideoLoadStart(arg0: unknown): unknown;
  trackWarning(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListeners {
  playback_start: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListenersPlaybackStartItem>;
  played_threshold_reached: Array<PlayedThresholdReachedItem2>;
  tracker_log_client_event: Array<LogClientEventItem>;
  tracking_data_created: Array<TrackingDataCreatedItem3>;
  tracking_data_finalized: Array<TrackingDataFinalizedItem3>;
  tracking_first_quartile: Array<TrackingFirstQuartileItem>;
  tracking_midpoint: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListenersTrackingMidpointItem>;
  tracking_third_quartile: Array<TrackingThirdQuartileItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListenersPlaybackStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListenersTrackingMidpointItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerQuartileTrackingEvents {
  firstEventFired: boolean;
  midEventFired: boolean;
  thirdEventFired: boolean;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerStallsInformation {
  msTotalStalled: number;
  nStalls: number;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseCache {
  _limit: number;
  _list: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseCacheList;
  _map: Record<string, unknown>;
  clear(): unknown;
  get(arg0: unknown): unknown;
  keys(): unknown;
  remove(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
  size(): unknown;
  values(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseCacheList {
  _id: Record<string, unknown>;
  append(arg0: unknown): unknown;
  first: null;
  insertAfter(arg0: unknown, arg1: unknown): unknown;
  last: null;
  length: number;
  remove(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManager {
  _appendProbableMediaCapabilities(arg0: unknown, arg1: unknown): unknown;
  _cacheServerCertificate(arg0: unknown): Promise<unknown>;
  _certificate: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerCertificate;
  _configFilter: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigFilter;
  _configs: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItem2
  >;
  _configuration: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfiguration;
  _destroyingSessions: Promise<Array<unknown>>;
  _disallowCodecs?: unknown;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _emeImpl: string;
  _extractPlayReadyChallenge(arg0: unknown, arg1: unknown): unknown;
  _handleLicenseResponse(arg0: unknown, arg1: unknown): unknown;
  _keySessions: Array<unknown>;
  _keySystemDeferred: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerKeySystemDeferred;
  _keySystemSettings: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerKeySystemSettings;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _noServerCertificate: boolean;
  _onMessage(arg0: unknown, arg1: unknown): unknown;
  _parseCapabilities(arg0: unknown): unknown;
  _pendingCertificateRequest: null;
  _precacheServerCertificate: boolean;
  _preferredKeySystems: Array<string>;
  _prepareConfiguration(arg0: unknown): unknown;
  _requestServerCertificate(arg0: unknown): unknown;
  _retryWithFallbackConfigs(): unknown;
  _saveSession(arg0: unknown): unknown;
  _selectKeySystem(arg0: unknown): unknown;
  _testMediaKeys(arg0: unknown): Promise<unknown>;
  _transport: VideoAPIPlayerPublicTransport;
  _trySetServerCertificate(arg0: unknown, arg1: unknown): unknown;
  _unauthServerCertificateBase: string;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  createMediaKeys(arg0: unknown): unknown;
  createSessionWithParams(arg0: unknown): Promise<unknown>;
  destroySessions(): Promise<unknown>;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getKeySystemImpl(): string;
  getKeySystemInfo(): Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigurationPromise>;
  init(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  removeMediaKeys(arg0: unknown): Promise<unknown>;
  requestMediaKeySystemAccess(arg0: unknown): Promise<unknown>;
  setMediaKeys(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerCertificate {
  contents: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerCertificateContents;
  expiry: number;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerCertificateContents {
  readonly byteLength: number;
  readonly detached: boolean;
  readonly maxByteLength: number;
  readonly resizable: boolean;
  resize(arg0: unknown): unknown;
  slice(arg0: unknown, arg1: unknown): unknown;
  transfer(): unknown;
  transferToFixedLength(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigFilter {
  compile(arg0: unknown, arg1: unknown): unknown;
  readonly dotAll: boolean;
  exec(arg0: unknown): unknown;
  readonly flags: string;
  readonly global: boolean;
  readonly hasIndices: boolean;
  readonly ignoreCase: boolean;
  lastIndex: number;
  readonly multiline: boolean;
  readonly source: string;
  readonly sticky: boolean;
  test(arg0: unknown): unknown;
  toString(): unknown;
  readonly unicode: boolean;
  readonly unicodeSets: boolean;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItem {
  audioCapabilities: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItemAudioCapabilitiesItem>;
  distinctiveIdentifier: string;
  initDataTypes: Array<string>;
  label: string;
  persistentState: string;
  sessionTypes: Array<string>;
  videoCapabilities: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItemAudioCapabilitiesItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItem2 {
  audioCapabilities: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItemAudioCapabilitiesItem>;
  distinctiveIdentifier: string;
  initDataTypes: Array<string>;
  label: string;
  persistentState: string;
  sessionTypes: Array<string>;
  videoCapabilities: Array<unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigsItemAudioCapabilitiesItem {
  contentType: string;
  robustness: string;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfiguration {
  promise: Promise<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigurationPromise>;
  reject(arg0: unknown): unknown;
  resolve(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerConfigurationPromise {
  audioFormats: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem>;
  keySystem: string;
  keySystemImpl: string;
  keySystemLabel: string;
  videoFormats: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerKeySystemDeferred {
  promise: Promise<unknown>;
  reject(arg0: unknown): unknown;
  resolve(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerKeySystemSettings {
  commonName: string;
  licenseServer: string;
  pssh_field: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes;
  withCertificate: boolean;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseEmeManagerListeners {
  license_request_capped: Array<LicenseRequestCappedItem>;
  license_request_error: Array<LicenseRequestErrorItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolver {
  _getFallbackLicenseURL(arg0: unknown, arg1: unknown): unknown;
  _onConnectionId(): unknown;
  _sdk: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolverSdk;
  _securityLevel: null;
  _transport: VideoAPIPlayerPublicTransport;
  _urls: Record<string, unknown>;
  _useTestLicenseServer: boolean;
  destroy(): unknown;
  get(arg0: unknown, arg1: unknown): Promise<unknown>;
  remove(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolverSdk {
  name: string;
  version: string;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListeners {
  before_load: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBeforeLoadItem>;
  before_stop: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBeforeStopItem>;
  before_volume_change: Array<BeforeVolumeChangeItem>;
  buffering_end: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBufferingEndItem>;
  buffering_start: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBufferingStartItem>;
  can_preload: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersCanPreloadItem>;
  capped: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersCappedItem>;
  content_initialized: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersContentInitializedItem>;
  displayed_cues_changed: Array<DisplayedCuesChangedItem2>;
  duration_changed: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersDurationChangedItem>;
  ended: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersEndedItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersEndedItem2
  >;
  error: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem2
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem3
  >;
  first_bytes: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersFirstBytesItem>;
  load: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoadItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoadItem2
  >;
  log_client_event: Array<LogClientEventItem2>;
  loop_restart: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoopRestartItem>;
  media_playback_mode_changed: Array<PlaybackModeChangedItem3>;
  media_playback_quality_changed: Array<PlaybackQualityChangedItem>;
  muted_changed: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersMutedChangedItem>;
  pause_fulfilled: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPauseFulfilledItem>;
  paused: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPausedItem>;
  playback_speed_changed: Array<PlaybackSpeedChangedItem3>;
  playback_start: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlaybackStartItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlaybackStartItem2
  >;
  played_threshold_reached: Array<PlayedThresholdReachedItem3>;
  player_autoplay_failed: Array<PlayerAutoplayFailedItem2>;
  playing: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlayingItem>;
  playing_profile_changed: Array<PlayingProfileChangedItem3 | PlayingProfileChangedItem4>;
  position_changed: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPositionChangedItem>;
  preloading_error: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPreloadingErrorItem>;
  progress: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersProgressItem>;
  rebuffering_end: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersRebufferingEndItem>;
  rebuffering_start: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersRebufferingStartItem>;
  released: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReleasedItem>;
  reporting_complete: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingCompleteItem>;
  reporting_creative_view: Array<ReportingCreativeViewItem2>;
  reporting_error: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingErrorItem>;
  reporting_first_quartile: Array<ReportingFirstQuartileItem2>;
  reporting_midpoint: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingMidpointItem>;
  reporting_pause: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingPauseItem>;
  reporting_resume: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingResumeItem>;
  reporting_start: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingStartItem>;
  reporting_third_quartile: Array<ReportingThirdQuartileItem2>;
  resume_fulfilled: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersResumeFulfilledItem>;
  seek_panels_loaded: Array<SeekPanelsLoadedItem2>;
  seeking: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersSeekingItem>;
  stalled: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersStalledItem>;
  subtitle_language_changed: Array<SubtitleLanguageChangedItem2>;
  subtitle_languages_loaded: Array<SubtitleLanguagesLoadedItem2>;
  subtitle_visibility_changed: Array<SubtitleVisibilityChangedItem2>;
  timeout: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersTimeoutItem>;
  tracking_data_created: Array<TrackingDataCreatedItem4 | TrackingDataCreatedItem5>;
  tracking_data_finalized: Array<TrackingDataFinalizedItem4 | TrackingDataFinalizedItem5>;
  video_element_appended: Array<VideoElementAppendedItem2>;
  video_element_removed: Array<VideoElementRemovedItem2>;
  video_profile_changed: Array<VideoProfileChangedItem>;
  video_surface_changed: Array<VideoSurfaceChangedItem3>;
  video_visibility_changed: Array<VideoVisibilityChangedItem3>;
  volume_changed: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersVolumeChangedItem>;
  warning: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersWarningItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBeforeLoadItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBeforeStopItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBufferingEndItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersBufferingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersCanPreloadItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersCappedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersContentInitializedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersDurationChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersEndedItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersEndedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersErrorItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersFirstBytesItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoadItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoadItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersLoopRestartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersMutedChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPausedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPauseFulfilledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlaybackStartItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlaybackStartItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPlayingItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPositionChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersPreloadingErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersProgressItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersRebufferingEndItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersRebufferingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReleasedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingCompleteItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingErrorItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingMidpointItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingPauseItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingResumeItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersReportingStartItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersResumeFulfilledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersSeekingItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersStalledItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersTimeoutItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersVolumeChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListenersWarningItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfig {
  formats: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormats;
  formatsInfo: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfo;
  keysystem: string;
  keysystem_impl: string;
  keysystem_label: string;
  supports: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigSupports;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormats {
  audio: Array<string>;
  video: Array<string>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfo {
  audio: Array<
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem
    | VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem2
  >;
  video: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem {
  codec: string;
  contentType: string;
  mimeType: string;
  robustness: string;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem2 {
  codec: string;
  contentType: string;
  mimeType: string;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigSupports {
  protected_audio: boolean;
  protected_video: boolean;
  unprotected_audio: boolean;
  unprotected_video: boolean;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediator {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListeners {
  fragment_fetch_error: Array<FragmentFetchErrorItem>;
  fragment_fetched: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListenersFragmentFetchedItem>;
  video_profile: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListenersVideoProfileItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListenersFragmentFetchedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListenersVideoProfileItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlayabilityChecker {
  _createMediaElement(): unknown;
  isMSEPlayable(arg0: unknown): unknown;
  isPlayable(arg0: unknown, arg1: unknown): unknown;
  isURLPlayable(arg0: unknown, arg1: unknown): unknown;
  isWebKitMediaKeysPlayable(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlaybackSpeedRange {
  max: number;
  min: number;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlayerContainerManager {
  eject(arg0: unknown): unknown;
  inject(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseStatistics {
  _bandwidthEstimator: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManager;
  getSample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseSubtitleManager {
  _activeLanguage?: unknown;
  _crossOrigin: null;
  _currentVideoContent: null;
  _deactivateListeners: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _displayedCues: Array<unknown>;
  _emitDisplayedCues(): unknown;
  _emitSubtitleLanguageChanged(): unknown;
  _isVisible: boolean;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseSubtitleManagerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onAddTrack(): unknown;
  _onEnter(arg0: unknown): unknown;
  _onExit(arg0: unknown): unknown;
  _onLoadedMetadata(): unknown;
  _player: null;
  _preferredLanguage: string;
  _subscribeToCueEvents(arg0: unknown): unknown;
  _switchActiveTextTrack(): unknown;
  _unsubscribeFromCueEvents(): unknown;
  _unsubscribers: Array<unknown>;
  _updateActiveLanguage(): unknown;
  _updateTextTracks(): unknown;
  _updateVisibleState(): unknown;
  activateListeners(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areListenersActivated(): unknown;
  clear(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateListeners(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveLanguage(): unknown;
  getAvailableLanguages(): Array<unknown>;
  hide(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setLanguage(arg0: unknown): unknown;
  setPlayer(arg0: unknown): unknown;
  setVideoContent(arg0: unknown): unknown;
  show(): unknown;
  visible(): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseSubtitleManagerListeners {
  displayed_cues_changed: Array<DisplayedCuesChangedItem3>;
  subtitle_language_changed: Array<SubtitleLanguageChangedItem3>;
  subtitle_languages_loaded: Array<SubtitleLanguagesLoadedItem3>;
  subtitle_visibility_changed: Array<SubtitleVisibilityChangedItem3>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoResolver {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoResolverListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _parseManifestResponse(arg0: unknown): unknown;
  _transport: VideoAPIPlayerPublicTransport;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getInitSegmentURLs(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  getManifest(arg0: unknown): unknown;
  getSegmentURLs(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoResolverListeners {
  video_manifest_resolve_failed: Array<ManifestResolveFailedItem>;
  video_manifest_resolved: Array<VideoManifestResolvedItem>;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescer {
  _addEvent(arg0: unknown): unknown;
  _cancelPendingEvents(): unknown;
  _flushTimer: null;
  _getCurrentPosition(): unknown;
  _lastEmittedState: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescerLastEmittedState;
  _onFlush(arg0: unknown): unknown;
  _pendingEvents: Array<unknown>;
  _pendingGroupPositionMs: null;
  _reconcileAndFlush(): unknown;
  _shouldSuppressEmission(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addSurfaceEvent(arg0: unknown): unknown;
  addVisibilityEvent(arg0: unknown): unknown;
  flush(): unknown;
  hasPendingEvents(): boolean;
}

export interface VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescerLastEmittedState {
  positionMs: number;
  videoSurface: string;
  visible: boolean;
}

export interface VideoAPIPlayerPublicTransport {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerPublicTransportListeners;
  _metaListeners: VideoAPIPlayerPublicTransportMetaListeners;
  _onAddConnectionIdListener(arg0: unknown, arg1: unknown): unknown;
  _onRemoveConnectionIdListener(arg0: unknown, arg1: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  EVENT_ACCESS_TOKEN: string;
  EVENT_CONNECTION_ID: string;
  EVENT_CONNECTION_OFFLINE: string;
  EVENT_CONNECTION_ONLINE: string;
  EVENT_ENDPOINTS_RESOLVED: string;
  getConnectionId(): Promise<string>;
  getEndpoints(): TransportEndpoints;
  getInitTime(): number;
  getLastToken(): string;
  getPluginAPI(arg0: unknown): unknown;
  handlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  hasPlugin(arg0: unknown): unknown;
  matchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  request(arg0: unknown, arg1: unknown): unknown;
  StatusCode: Record<string, number | string>;
  StatusFamily: Record<string, number | string>;
  unhandlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unmatchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface VideoAPIPlayerPublicTransportListeners {
  connection_offline: Array<VideoAPIPlayerPublicTransportListenersConnectionOfflineItem>;
}

export interface VideoAPIPlayerPublicTransportListenersConnectionOfflineItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPlayerPublicTransportMetaListeners {
  add: VideoAPIPlayerPublicTransportMetaListenersAdd;
  remove: VideoAPIPlayerPublicTransportMetaListenersAdd;
}

export interface VideoAPIPlayerPublicTransportMetaListenersAdd {
  connection_id: Array<VideoAPIPlayerPublicTransportMetaListenersAddConnectionIdItem>;
}

export interface VideoAPIPlayerPublicTransportMetaListenersAddConnectionIdItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIPrefsClient {
  create(arg0: unknown, arg1: unknown): unknown;
  get(arg0: unknown, arg1: unknown): unknown;
  getAll(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  set(arg0: unknown, arg1: unknown): unknown;
  sub(arg0: unknown, arg1: unknown): unknown;
  subAll(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface VideoAPIVideoCoordinator {
  _config: VideoAPIVideoCoordinatorConfig;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _isSeekPastStopPosition(arg0: unknown): unknown;
  _listeners: VideoAPIVideoCoordinatorListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onProgress(arg0: unknown): unknown;
  _playerInterrupter: VideoAPIVideoCoordinatorPlayerInterrupter;
  _playerRouter: VideoAPIVideoCoordinatorPlayerRouter;
  _startPlayback(arg0: unknown): unknown;
  _subVolumeSub: VideoAPIVideoCoordinatorSubVolumeSub;
  _videoContextPlayerSub: VideoAPIVideoCoordinatorVideoContextPlayerSub;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getTrackMetadata(arg0: unknown): Promise<unknown>;
  initialize(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onCommandReceived(arg0: unknown): Promise<unknown>;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  release(): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  reportSurface(arg0: unknown): unknown;
  sendContextPlayerError(arg0: unknown): unknown;
  setFullscreen(): unknown;
  setMinimizeBitrate(arg0: unknown): unknown;
  setPip(): unknown;
  setWindow(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorConfig {
  ads: VideoAPIVideoCoordinatorConfigAds;
  cosmos: Cosmos;
  createPlayerOptions: VideoAPIVideoCoordinatorConfigCreatePlayerOptions;
  enableMediaPlaybackReporting: boolean;
  esperantoEndpoints: VideoAPIVideoCoordinatorConfigEsperantoEndpoints;
  experimental: VideoAPIVideoCoordinatorConfigExperimental;
  logging: VideoAPIVideoCoordinatorConfigLogging;
  observerFactories: Array<(() => unknown) | ((arg0: unknown) => unknown)>;
}

export interface VideoAPIVideoCoordinatorConfigAds {
  videoOnVideoSaiEnabled: boolean;
}

export interface VideoAPIVideoCoordinatorConfigCreatePlayerOptions {
  config: VideoAPIVideoCoordinatorConfigCreatePlayerOptionsConfig;
  platform_identifier: string;
  transport: Transport;
}

export interface VideoAPIVideoCoordinatorConfigCreatePlayerOptionsConfig {
  codecPriorities: StandalonePlayerCoordinatorAPICodecPriorities;
  disallowRobustnessValues: Array<string>;
  mux: VideoAPIVideoCoordinatorConfigCreatePlayerOptionsConfigMux;
  videoPlayerContainer: string;
}

export interface VideoAPIVideoCoordinatorConfigCreatePlayerOptionsConfigMux {
  disable: boolean;
}

export interface VideoAPIVideoCoordinatorConfigEsperantoEndpoints {
  connectVolumeService: VideoAPIConnectVolumeService;
}

export interface VideoAPIVideoCoordinatorConfigExperimental {
  seekToAd: boolean;
}

export interface VideoAPIVideoCoordinatorConfigLogging {
  betamaxPlaybackSession: VideoAPIVideoCoordinatorConfigLoggingBetamaxPlaybackSession;
  endVideo: VideoAPIVideoCoordinatorConfigLoggingEndVideo;
}

export interface VideoAPIVideoCoordinatorConfigLoggingBetamaxPlaybackSession {
  eventSender: EventSender;
  pendingEventsService: VideoAPIPendingEventsService;
  usePendingLogger: boolean;
}

export interface VideoAPIVideoCoordinatorConfigLoggingEndVideo {
  endVideoEndpoint: VideoAPIVideoCoordinatorConfigLoggingEndVideoEndVideoEndpoint;
  productStateProvider: VideoAPIVideoCoordinatorConfigLoggingEndVideoProductStateProvider;
}

export interface VideoAPIVideoCoordinatorConfigLoggingEndVideoEndVideoEndpoint {
  create(): unknown;
  send(): unknown;
  update(): unknown;
}

export interface VideoAPIVideoCoordinatorConfigLoggingEndVideoProductStateProvider {
  isIncognito(): boolean;
  streamingRules(): unknown;
}

export interface VideoAPIVideoCoordinatorListeners {
  PLAYER_INITIALIZED: Array<VideoAPIVideoCoordinatorListenersPLAYERINITIALIZEDItem>;
}

export interface VideoAPIVideoCoordinatorListenersPLAYERINITIALIZEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerInterrupter {
  _cosmos: Cosmos;
  checkForInterruption(arg0: unknown, arg1: unknown): unknown;
  clear(): unknown;
  getStopPosition(): unknown;
  setStopPosition(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouter {
  _adPlayer: VideoAPIVideoCoordinatorPlayerRouterAdPlayer;
  _mainPlayer: VideoAPIVideoCoordinatorPlayerRouterMainPlayer;
  _playNewTrack(arg0: unknown): unknown;
  _resumeCurrentTrack(arg0: unknown): Promise<unknown>;
  _switchPlayer(arg0: unknown, arg1: unknown): unknown;
  addPlayer(arg0: unknown, arg1: unknown): unknown;
  getNonMatchingPlayerByPlaybackId(arg0: unknown): unknown;
  getPlayerByPlaybackId(arg0: unknown): unknown;
  hideSubtitles(): unknown;
  pause(arg0: unknown): unknown;
  play(arg0: unknown): unknown;
  release(): unknown;
  resume(arg0: unknown): unknown;
  seek(arg0: unknown, arg1: unknown): unknown;
  setMarkers(arg0: unknown, arg1: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPlayerVisibility(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  setWindow(arg0: unknown): unknown;
  showSubtitles(): unknown;
  stop(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayer {
  _config: VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfig;
  _coreVideoPlayerReporter: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporter;
  _createMarkerPlaybackObserver(arg0: unknown): unknown;
  _createStandalonePlayer(): unknown;
  _failPlayback(): unknown;
  _generatePlaybackObservers(arg0: unknown): unknown;
  _hasValidRoyaltyReporting(arg0: unknown, arg1: unknown): unknown;
  _initEventBridge(arg0: unknown): unknown;
  _onPlayerInitializationDone(): unknown;
  _onPlayerInitializationFailed(arg0: unknown): unknown;
  _onStateChanged(arg0: unknown): unknown;
  _parseMarker(arg0: unknown): unknown;
  _playerAvailable: boolean;
  _standalonePlayer: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayer;
  getCurrentState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getEventBridge(): unknown;
  getMediaElement(): unknown;
  getPlaybackId(): unknown;
  getStandalonePlayer(): VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayer;
  handleRoyaltyReportingFailure(): unknown;
  hideNode(): unknown;
  hideSubtitles(): unknown;
  pause(): unknown;
  playTracks(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  rebuildMarkers(arg0: unknown): unknown;
  release(): unknown;
  resume(): unknown;
  seek(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPlayerVisibility(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  setWindow(arg0: unknown): unknown;
  showNode(): unknown;
  showSubtitles(): unknown;
  stop(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfig {
  ads: VideoAPIVideoCoordinatorConfigAds;
  cosmos: Cosmos;
  createPlayerOptions: VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfigCreatePlayerOptions;
  enableMediaPlaybackReporting: boolean;
  esperantoEndpoints: VideoAPIVideoCoordinatorConfigEsperantoEndpoints;
  experimental: VideoAPIVideoCoordinatorConfigExperimental;
  logging: VideoAPIVideoCoordinatorConfigLogging;
  observerFactories: Array<(() => unknown) | ((arg0: unknown) => unknown)>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfigCreatePlayerOptions {
  config: VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfigCreatePlayerOptionsConfig;
  platform_identifier: string;
  transport: Transport;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerConfigCreatePlayerOptionsConfig {
  codecPriorities: StandalonePlayerCoordinatorAPICodecPriorities;
  disallowProtectedTracks: boolean;
  disallowRobustnessValues: Array<string>;
  mux: VideoAPIVideoCoordinatorConfigCreatePlayerOptionsConfigMux;
  videoPlayerContainer: string;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporter {
  _convertPlayerStateToUpdatePayload(arg0: unknown): unknown;
  _cosmos: Cosmos;
  _isVideoVisibe: boolean;
  _lastKnownPosition: number;
  _listeners: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterListeners;
  _onBeforePlayerLoad(arg0: unknown): unknown;
  _onError(arg0: unknown): unknown;
  _onMarkerReached(arg0: unknown): unknown;
  _onPaused(arg0: unknown): unknown;
  _onPlaying(arg0: unknown): unknown;
  _onPositionChanged(arg0: unknown): unknown;
  _onProgress(arg0: unknown): unknown;
  _onSeeking(): unknown;
  _onStateChanged(arg0: unknown): unknown;
  _onStopped(arg0: unknown): unknown;
  _onTrackEnded(arg0: unknown): unknown;
  _onVideoSurfaceChanged(arg0: unknown): unknown;
  _onVideoVisibilityChanged(arg0: unknown): unknown;
  _pausedSinceLastActiveBroadcast: boolean;
  _playbackStack: string;
  _seekNotYetReported: boolean;
  _sendAdvance(arg0: unknown): unknown;
  _sendFinalStatePayload(arg0: unknown): unknown;
  _sendPlaybackError(arg0: unknown): unknown;
  _sendPlaybackState(arg0: unknown): unknown;
  _sendPlaybackStatePayload(arg0: unknown): unknown;
  _standalonePlayer: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayer;
  _streamingType: string;
  captureFormerPosition(): unknown;
  release(): unknown;
  sendContextPlayerError(arg0: unknown): unknown;
  sendCurrentPlaybackState(): unknown;
  setMarkerEventSource(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterListeners {
  BEFORE_PLAYER_LOAD(arg0: unknown): unknown;
  ERROR(arg0: unknown): unknown;
  PAUSED(arg0: unknown): unknown;
  PLAYING(arg0: unknown): unknown;
  POSITION_CHANGED(arg0: unknown): unknown;
  PROGRESS(arg0: unknown): unknown;
  SEEKING(): unknown;
  STATE_CHANGED(arg0: unknown): unknown;
  STOPPED(arg0: unknown): unknown;
  TRACK_ENDED(arg0: unknown): unknown;
  VIDEO_SURFACE_CHANGED(arg0: unknown): unknown;
  VIDEO_VISIBILITY_CHANGED(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayer {
  _autoActivateElement: boolean;
  _awaitFinalTracking(): Promise<unknown>;
  _destroyed: boolean;
  _destroyPromise: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _emitStateChanged(): unknown;
  _init(): unknown;
  _listeners: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListeners;
  _listPlayer: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayer;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onBeforeOnlineDisconnect(arg0: unknown): unknown;
  _playerPromise: Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromise>;
  _publicTransport: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport;
  _trackingOutstanding: boolean;
  _transport: Transport;
  activateElement(): unknown;
  activateSubtitleEvents(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateSubtitleEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): Promise<null>;
  getCurrentState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getMediaConfig(): Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getPlayerVisibility(): Promise<boolean>;
  getSeekPanels(): Promise<null>;
  getState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getSubtitleLanguages(): Promise<Array<unknown>>;
  getVideoProfiles(): Promise<Array<unknown>>;
  getVolume(): Promise<number>;
  hideSubtitles(): unknown;
  nextTrack(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): unknown;
  playList(arg0: unknown, arg1: unknown): unknown;
  playTracks(arg0: unknown, arg1: unknown): unknown;
  preloadTrack(arg0: unknown): unknown;
  previousTrack(): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  resolveTrack(arg0: unknown, arg1: unknown): unknown;
  resume(): unknown;
  seek(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPlayerVisibility(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  showSubtitles(): unknown;
  stop(): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListeners {
  BEFORE_PLAYER_LOAD: Array<BEFOREPLAYERLOADItem2>;
  CLEARED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersCLEAREDItem>;
  DURATION_CHANGED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersDURATIONCHANGEDItem>;
  ERROR: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersERRORItem>;
  LIST_CHANGED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersLISTCHANGEDItem>;
  MUTED_CHANGED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersMUTEDCHANGEDItem>;
  PAUSED: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPAUSEDItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPAUSEDItem2
  >;
  PLAYER_INITIALIZATION_DONE: Array<PLAYERINITIALIZATIONDONEItem2>;
  PLAYER_INITIALIZATION_FAILED: Array<PLAYERINITIALIZATIONFAILEDItem2>;
  PLAYING: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPLAYINGItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPLAYINGItem2
  >;
  PLAYING_PROFILE_CHANGED: Array<PLAYINGPROFILECHANGEDItem2>;
  POSITION_CHANGED: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPOSITIONCHANGEDItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPOSITIONCHANGEDItem2
  >;
  PROGRESS: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPROGRESSItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPROGRESSItem2
  >;
  REBUFFERING_END: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersREBUFFERINGENDItem>;
  REBUFFERING_START: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersREBUFFERINGSTARTItem>;
  SEEKING: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSEEKINGItem>;
  SPEED_CHANGED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSPEEDCHANGEDItem>;
  STATE_CHANGED: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTATECHANGEDItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTATECHANGEDItem2
  >;
  STOPPED: Array<
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTOPPEDItem
    | VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTOPPEDItem2
  >;
  TRACK_ENDED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersTRACKENDEDItem>;
  TRACK_LOADED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersTRACKLOADEDItem>;
  TRACKING_DATA_CREATED: Array<TRACKINGDATACREATEDItem2>;
  TRACKING_DATA_FINALIZED: Array<TRACKINGDATAFINALIZEDItem2>;
  VIDEO_SURFACE_CHANGED: Array<VIDEOSURFACECHANGEDItem2>;
  VIDEO_VISIBILITY_CHANGED: Array<VIDEOVISIBILITYCHANGEDItem2>;
  VOLUME_CHANGED: Array<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersVOLUMECHANGEDItem>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersCLEAREDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersDURATIONCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersERRORItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersLISTCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersMUTEDCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPAUSEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPAUSEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPLAYINGItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPLAYINGItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPOSITIONCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPOSITIONCHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPROGRESSItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersPROGRESSItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersREBUFFERINGENDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersREBUFFERINGSTARTItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSEEKINGItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSPEEDCHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTATECHANGEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTATECHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTOPPEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersSTOPPEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersTRACKENDEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersTRACKLOADEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListenersVOLUMECHANGEDItem {
  listener(): unknown;
  options: Record<string, unknown>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayer {
  _attachPlayerEvents(arg0: unknown): unknown;
  _changeTrack(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _currentSeqId: number;
  _currentTrack: null;
  _currentTrackOptions: null;
  _destroyPromise: null;
  _detachPlayerEvents(arg0: unknown): unknown;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _getPositionOffsetMs(): unknown;
  _getTrackPlayer(): unknown;
  _handleBeforeLoad(arg0: unknown): unknown;
  _handleCanPreload(): unknown;
  _handleCapped(arg0: unknown): unknown;
  _handleDurationChanged(arg0: unknown): unknown;
  _handleEnded(arg0: unknown): unknown;
  _handleError(arg0: unknown): unknown;
  _handleLoopRestart(arg0: unknown): unknown;
  _handlePaused(arg0: unknown): unknown;
  _handlePauseFulfilled(arg0: unknown): unknown;
  _handlePlayedThresholdReached(arg0: unknown): unknown;
  _handlePlayerInitError(arg0: unknown): unknown;
  _handlePlayerLoad(arg0: unknown): unknown;
  _handlePlaying(arg0: unknown): unknown;
  _handlePlayingProfileChanged(arg0: unknown): unknown;
  _handlePositionChanged(arg0: unknown): unknown;
  _handleProgress(arg0: unknown): unknown;
  _handleResumeFulfilled(arg0: unknown): unknown;
  _handleSeeking(arg0: unknown): unknown;
  _handleSeekPanelsLoaded(arg0: unknown): unknown;
  _handleSpeedChanged(arg0: unknown): unknown;
  _handleTimeout(arg0: unknown): unknown;
  _handleTrackLoaded(arg0: unknown): unknown;
  _incrementSeqId(): unknown;
  _init(): unknown;
  _listeners: VideoAPIPlayerListPlayerListeners;
  _listErrorCount: number;
  _listPlayCount: number;
  _loadedList: null;
  _loadedOptions: null;
  _maxListErrors: number;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _performSeek(arg0: unknown, arg1: unknown): Promise<unknown>;
  _playerListeners(): unknown;
  _preloadUpcomingTrack(): unknown;
  _repeatMode: string;
  _replaceCurrentList(arg0: unknown): unknown;
  _seekOperationId: number;
  _setListIndex(arg0: unknown, arg1: unknown): Promise<unknown>;
  _setListOptions(arg0: unknown): unknown;
  _shuffled: boolean;
  _skippedStopPosition: null;
  _splitLoopPlaybackSession?: unknown;
  _stop(arg0: unknown, arg1: unknown): unknown;
  _stopPositionUpdateId: number;
  _trackPlayerPromise: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromise;
  _trackPlayerSource: Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromise>;
  _translateDuration(arg0: unknown): unknown;
  _translatePosition(arg0: unknown): unknown;
  _uid: number;
  _writeStopPosition(arg0: unknown): unknown;
  activateCueEvents(): unknown;
  activateElement(): unknown;
  adaptToElementSize(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  canChangeTrack(): Promise<boolean>;
  clear(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateCueEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): Promise<null>;
  getAudioProcessor(): Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioProcessor>;
  getCurrentBandwidth(): Promise<number>;
  getListConstants(): VideoAPIPlayerListPlayerListConstants;
  getLoadedList(): null;
  getLoadedOptions(): null;
  getMediaConfig(): Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getPlayerState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState>;
  getSeekPanels(): Promise<null>;
  getState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getStatistics(): Promise<null>;
  getSubtitleLanguages(): Promise<Array<unknown>>;
  getVideoSurface(): Promise<unknown>;
  getVideoVariants(): Promise<Array<unknown>>;
  getVolume(): Promise<number>;
  hideSubtitles(): unknown;
  load(arg0: unknown, arg1: unknown): unknown;
  next(arg0: unknown): Promise<unknown>;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): unknown;
  play(arg0: unknown, arg1: unknown): unknown;
  preloadTrack(arg0: unknown): unknown;
  previous(arg0: unknown): Promise<unknown>;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  resume(): unknown;
  seek(arg0: unknown): Promise<unknown>;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setRepeatMode(arg0: unknown): Promise<unknown>;
  setShuffle(arg0: unknown): Promise<unknown>;
  setStopPosition(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  showSubtitles(): unknown;
  stop(arg0: unknown): unknown;
  stopAndWaitForCleanup(arg0: unknown): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromise {
  promise: Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromise>;
  reject(arg0: unknown): unknown;
  resolve(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromise {
  _abortController: null;
  _abrManager: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAbrManager;
  _activeMimeTypes: Record<string, unknown>;
  _adaptVideoBitrateBasedOnVisibility(): unknown;
  _addPlayerEvents(arg0: unknown): unknown;
  _allowMixedAVC1Codecs: boolean;
  _audioPlayerContainer?: unknown;
  _audioProcessor: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioProcessor;
  _audioResolver: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioResolver;
  _bufferManager: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManager;
  _cache: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseCache;
  _canPreloadEmitted: boolean;
  _checkKeySystemAccess(arg0: unknown): Promise<unknown>;
  _checkPlayingProfile(arg0: unknown, arg1: unknown): unknown;
  _cleanMediaKeys(arg0: unknown): unknown;
  _clearBufferOnSeek: boolean;
  _codecPriorities: StandalonePlayerCoordinatorAPICodecPriorities;
  _configureLoadingTimeout(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _createContent(arg0: unknown): Promise<unknown>;
  _createPlayer(arg0: unknown): unknown;
  _cubicVolume: boolean;
  _currentContent: null;
  _currentMediaPlaybackMode: null;
  _currentPlayingProfile: null;
  _defaultPlayerContainerEjector(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _defaultPlayerContainerInjector(arg0: unknown, arg1: unknown): unknown;
  _destroyed: boolean;
  _disableBufferingBeforeLicense: boolean;
  _disableCache: boolean;
  _disableLicensePrefetch: boolean;
  _disallowCodec(arg0: unknown): unknown;
  _disallowProfile?: unknown;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _emeManager: null;
  _emitEnded(): unknown;
  _emitEndedAtStopPositionIfReached(): unknown;
  _emitError(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  _emitReporting(arg0: unknown): unknown;
  _emitWarning(arg0: unknown, arg1: unknown): unknown;
  _enableAbrOnElementSize: boolean;
  _enableAbrOnVisibilityChange: boolean;
  _fatalOnNextError: boolean;
  _getCacheKey(arg0: unknown): unknown;
  _getContainerElement(arg0: unknown): unknown;
  _getContentPromise(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _getCurrentMediaQuality(): unknown;
  _getRebufferingLatency(): Promise<unknown>;
  _handleCanPlayThrough(arg0: unknown): unknown;
  _handleLoadedMetadata(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _handleLoadingComplete(arg0: unknown, arg1: unknown): unknown;
  _handleLoadingError(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): Promise<unknown>;
  _handleLoopRestart(arg0: unknown): unknown;
  _init(): unknown;
  _isNativeLoopWrap(arg0: unknown, arg1: unknown): unknown;
  _isPlaying(): unknown;
  _isRebufferingTargetReached(): unknown;
  _isVideoVisible: boolean;
  _lastLoopRestartMonotonic: null;
  _lastReportedPlaybackSpeed: null;
  _lastReportedPosition: null;
  _licenseRequested: boolean;
  _licenseURLResolver: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolver;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseListeners;
  _loadContent(arg0: unknown, arg1: unknown): unknown;
  _loaded: boolean;
  _loadingTimeout?: unknown;
  _loadMSEContent(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _loadURLContent(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  _loopWrapSeekGuard: boolean;
  _measurePreloadWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _mediaConfig: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfig;
  _mediator: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediator;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _mutedExplicitlySet: boolean;
  _newBufferPerTrack: boolean;
  _newElementPerTrack: boolean;
  _newKeySystemAccessPerTrack?: unknown;
  _newMediaKeysPerTrack?: unknown;
  _onBufferError(arg0: unknown): unknown;
  _onBufferUpdateEnd(): unknown;
  _onCanPlay(): unknown;
  _onCanPlayThrough(): unknown;
  _onDurationChange(): unknown;
  _onEncrypted(arg0: unknown): unknown;
  _onEnded(): unknown;
  _onError(): unknown;
  _onFragmentFetched(arg0: unknown): unknown;
  _onLicenseRequestCapped(arg0: unknown): unknown;
  _onLicenseRequestError(arg0: unknown): unknown;
  _onLoadedData(): unknown;
  _onLoadedMetadata(): unknown;
  _onNavigatorOffline(): unknown;
  _onPageHide(): unknown;
  _onPause(): unknown;
  _onPlay(): unknown;
  _onPlayedThresholdReached(arg0: unknown): unknown;
  _onPlaying(): unknown;
  _onPlayingProfileChanged(arg0: unknown): unknown;
  _onProfileChanged(arg0: unknown): unknown;
  _onQuotaExceeded(): unknown;
  _onRateChange(): unknown;
  _onRequiresDuration(): unknown;
  _onSeeked(): unknown;
  _onSeeking(): unknown;
  _onSyntheticEnded(): unknown;
  _onTimeUpdate(): unknown;
  _onVideoResize(): unknown;
  _onVolumeChanged(): unknown;
  _onWaiting(): unknown;
  _pauseToken: number;
  _playabilityChecker: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromisePlayabilityChecker;
  _playbackSpeedRange: VideoAPIPlayerListPlayerTrackPlayerPromisePromisePlaybackSpeedRange;
  _player: null;
  _playerActivated: boolean;
  _playerContainerManager: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromisePlayerContainerManager;
  _playerSpeed: number;
  _playerVolume: number;
  _playId: number;
  _preferredBitrate: number;
  _preferredMediaPlaybackQuality: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseActiveMimeTypes;
  _preinitMediaElement(): Promise<unknown>;
  _preloadingTracks: Record<string, unknown>;
  _preloadThreshold: number;
  _prepareMediaElement(arg0: unknown, arg1: unknown): Promise<unknown>;
  _rebuffering: boolean;
  _rebufferOnQuotaExceeded: boolean;
  _rebufferTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _recreateMediaElement(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  _removePlayerEvents(arg0: unknown): unknown;
  _requestLicense(arg0: unknown): Promise<unknown>;
  _seeking: boolean;
  _setAudioGain(arg0: unknown): unknown;
  _setPlaybackRate(): unknown;
  _setRebufferingState(arg0: unknown): unknown;
  _shouldNextErrorBeFatal(): unknown;
  _statistics: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseStatistics;
  _stopPosition: null;
  _stopPositionAllowed: boolean;
  _stopPositionEndedEmitted: boolean;
  _stopPositionUpdateId: number;
  _subtitleManager: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseSubtitleManager;
  _synthesizeEnded: boolean;
  _syntheticEndedToken: number;
  _tracker: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker;
  _transport: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport;
  _upcomingContent: null;
  _useResizeObserver: boolean;
  _videoPlayerContainer: string;
  _videoResolution?: unknown;
  _videoResolver: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseVideoResolver;
  _videoStateCoalescer: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescer;
  _videoSurface?: unknown;
  _volumeCommandId: null;
  activateCueEvents(): unknown;
  activateElement(): unknown;
  adaptToElementSize(arg0: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areSubtitlesShown(): unknown;
  continueTrackingForLoop(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateCueEvents(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveSubtitleLanguage(): unknown;
  getAudioProcessor(): VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioProcessor;
  getCurrentBandwidth(): number;
  getKeySystemInfo(): Promise<null>;
  getMediaConfig(): Promise<VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfig>;
  getMediaSource(): null;
  getPlaybackMetadataStore(): null;
  getPlayerPosition(): number;
  getPlayerState(): VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState;
  getSeekPanels(): null;
  getStatistics(): null;
  getSubtitleLanguages(): Array<unknown>;
  getVideoSurface(): unknown;
  getVideoVariants(): Array<unknown>;
  getVolume(): number;
  hideSubtitles(): unknown;
  load(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  pause(): Promise<unknown>;
  preload(arg0: unknown): Promise<unknown>;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  restartTrackingForLoop(arg0: unknown): unknown;
  resume(): Promise<unknown>;
  seek(arg0: unknown): unknown;
  setBackgrounded(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setMediaPlaybackMode(arg0: unknown): unknown;
  setMediaPlaybackQuality(arg0: unknown): unknown;
  setMuted(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPreferredBitrate(arg0: unknown): unknown;
  setStopPosition(arg0: unknown): Promise<unknown>;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoResolution(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown, arg1: unknown): unknown;
  showSubtitles(): unknown;
  stop(arg0: unknown, arg1: unknown): unknown;
  togglePlay(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAbrManager {
  _overrideBitrate: number;
  _sharedEstimator: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseAbrManagerSharedEstimator;
  getBandwidthEstimate(): number;
  overrideBitrate(arg0: unknown): unknown;
  sample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioProcessor {
  _audioContext: null;
  _buildNodePipeline(): unknown;
  _gainNode: null;
  _mediaElementSource: null;
  _nodes: Array<unknown>;
  _setMediaElementSource(arg0: unknown): unknown;
  destroy(): unknown;
  getAudioContext(): null;
  getPlayer(): null;
  resume(): unknown;
  setAudioGain(): unknown;
  setPlayer(arg0: unknown): unknown;
  suspend(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAudioResolver {
  _parseResponse(arg0: unknown, arg1: unknown): Promise<unknown>;
  _transport: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport;
  getCDNURL(arg0: unknown, arg1: unknown): unknown;
  getManifest(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManager {
  _bufferBehindTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _bufferedSegmentInfos: null;
  _bufferForTime(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): Promise<unknown>;
  _bufferTarget: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  _cachedBufferedSegmentInfo: null;
  _currentFillOperation: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerListeners;
  _mediaSourceManager: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManager;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _trackBufferedSegment(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  _trackBufferingProgress(arg0: unknown): unknown;
  _trackBufferURLs(arg0: unknown): unknown;
  _tracker: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker;
  abort(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  checkBufferHealth(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  dequeueUpdates(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  forceBuffer(arg0: unknown, arg1: unknown): unknown;
  getBufferedSegmentInfoForTime(arg0: unknown): unknown;
  getBufferTarget(): VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerBufferBehindTarget;
  getMediaSource(): null;
  injectInitSegment(arg0: unknown): Promise<unknown>;
  isPositionInCurrentFillRange(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  recreate(arg0: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setDuration(arg0: unknown): unknown;
  setPlayId(arg0: unknown): unknown;
  waitForCurrentFill(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManager {
  _abortUpdate(arg0: unknown): unknown;
  _appendUpdate(arg0: unknown): unknown;
  _currentInitSegments: Record<string, unknown>;
  _customSourceBufferParams: string;
  _destroySourceBuffers(): unknown;
  _disableBufferAbort: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _durationUpdate(arg0: unknown): unknown;
  _endUpdate(arg0: unknown): unknown;
  _init(): unknown;
  _isUpdating(): unknown;
  _lastBufferClearTime: number;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerMediaSourceManagerListeners;
  _mediaSource: null;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _mimeTypes: Record<string, unknown>;
  _onSourceClose(): unknown;
  _onSourceOpen(): unknown;
  _onUpdateEnd(): unknown;
  _playId: number;
  _removeUpdate(arg0: unknown): unknown;
  _sourceBuffers: Record<string, unknown>;
  _updateQueue: Array<unknown>;
  abort(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  appendBufferData(arg0: unknown, arg1: unknown, arg2: unknown): Promise<unknown>;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  dequeueUpdates(): unknown;
  destroy(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  endOfStream(arg0: unknown): unknown;
  getMediaSource(): null;
  getPlayId(): number;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  recreate(arg0: unknown): unknown;
  remove(arg0: unknown, arg1: unknown): Promise<unknown>;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setDuration(arg0: unknown): Promise<unknown>;
  setPlayId(arg0: unknown): unknown;
  tryUpdate(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseBufferManagerTracker {
  _checkPercentileThresholds(): unknown;
  _checkPlayedThreshold(): unknown;
  _deviceInfo: null;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _inheritLoadState(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _playbackHistory: Array<unknown>;
  _playbackMetadataStore: null;
  _playedThreshold: number;
  _playedThresholdReached: boolean;
  _quartileTrackingEvents: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerQuartileTrackingEvents;
  _trackingData: null;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  beginLoopIteration(arg0: unknown, arg1: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getMSPlayed(): number;
  getPlaybackMetadataStore(): null;
  getStallsInformation(): VideoAPIPlayerListPlayerTrackPlayerPromisePromiseBufferManagerTrackerStallsInformation;
  hasStartedPlaying(): boolean;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setActualDuration(arg0: unknown): unknown;
  setCalculatedDuration(arg0: unknown): unknown;
  setContentClass(arg0: unknown): unknown;
  setContentType(): unknown;
  setHadError(arg0: unknown): unknown;
  setIsVideoVisible(arg0: unknown): unknown;
  setKeyLatency(arg0: unknown): unknown;
  setKeySystem(arg0: unknown): unknown;
  setKeySystemAccessRefreshLatency(arg0: unknown): unknown;
  setKeySystemImpl(arg0: unknown): unknown;
  setKeySystemInfoLatency(arg0: unknown): unknown;
  setKeySystemLabel(arg0: unknown): unknown;
  setLicenseGenerationLatency(arg0: unknown): unknown;
  setLicenseMessageLatency(arg0: unknown): unknown;
  setLicensePreparationLatency(arg0: unknown): unknown;
  setLicenseRequestLatency(arg0: unknown): unknown;
  setLicenseResponseLatency(arg0: unknown): unknown;
  setLicenseSessionLatency(arg0: unknown): unknown;
  setLicenseUpdateLatency(arg0: unknown): unknown;
  setManifestLatency(arg0: unknown): unknown;
  setManifestParseLatency(arg0: unknown): unknown;
  setMediaType(arg0: unknown): unknown;
  setMemoryCached(arg0: unknown): unknown;
  setPersistentCached(arg0: unknown): unknown;
  setPreloadWaitLatency(arg0: unknown): unknown;
  setProtected(arg0: unknown): unknown;
  setResolveLatency(arg0: unknown): unknown;
  settleLoopBoundary(arg0: unknown): unknown;
  setUrl(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  trackBufferLoadStart(): unknown;
  trackBufferURL(arg0: unknown, arg1: unknown): unknown;
  trackBytesDownloaded(arg0: unknown): unknown;
  trackCanPlayThrough(): unknown;
  trackDecodeGateAnchors(arg0: unknown, arg1: unknown): unknown;
  trackFirstAppendDone(): unknown;
  trackFirstBytesLatency(): unknown;
  trackFragment(arg0: unknown): unknown;
  trackHeadLatency(): unknown;
  trackInitialRebuffering(arg0: unknown): unknown;
  trackKeyReceived(): unknown;
  trackLoadDone(arg0: unknown): unknown;
  trackLoadedData(): unknown;
  trackLoadFailed(): unknown;
  trackLoadStart(arg0: unknown): unknown;
  trackLoopRestart(): unknown;
  trackMediaElementSetupDone(): unknown;
  trackMediaElementSetupStart(): unknown;
  trackMsStalled(arg0: unknown): unknown;
  trackNavigatorOffline(): unknown;
  trackOffline(): unknown;
  trackPaused(arg0: unknown): unknown;
  trackPlay(arg0: unknown, arg1: unknown): unknown;
  trackPlaying(arg0: unknown): unknown;
  trackPlayingProfileChanged(arg0: unknown): unknown;
  trackPlayLatency(): unknown;
  trackPositionChanged(arg0: unknown): unknown;
  trackProfileChanged(arg0: unknown): unknown;
  trackProgress(arg0: unknown, arg1: unknown): unknown;
  trackSeekRebuffering(arg0: unknown): unknown;
  trackSourceOpenWaitDone(): unknown;
  trackSourceOpenWaitStart(): unknown;
  trackSpeedChanged(arg0: unknown, arg1: unknown): unknown;
  trackStopped(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  trackStrategy(arg0: unknown): unknown;
  trackVideoLoadStart(arg0: unknown): unknown;
  trackWarning(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseCache {
  _limit: number;
  _list: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseCacheList;
  _map: Record<string, unknown>;
  clear(): unknown;
  get(arg0: unknown): unknown;
  keys(): unknown;
  remove(arg0: unknown): unknown;
  set(arg0: unknown, arg1: unknown): unknown;
  size(): unknown;
  values(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseCacheList {
  _id: Record<string, unknown>;
  append(arg0: unknown): unknown;
  first: null;
  insertAfter(arg0: unknown, arg1: unknown): unknown;
  last: null;
  length: number;
  remove(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolver {
  _getFallbackLicenseURL(arg0: unknown, arg1: unknown): unknown;
  _onConnectionId(): unknown;
  _sdk: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseLicenseURLResolverSdk;
  _securityLevel: null;
  _transport: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport;
  _urls: Record<string, unknown>;
  _useTestLicenseServer: boolean;
  destroy(): unknown;
  get(arg0: unknown, arg1: unknown): Promise<unknown>;
  remove(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfig {
  formats: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormats;
  formatsInfo: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfo;
  supports: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigSupports;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfo {
  audio: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem2>;
  video: Array<VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediaConfigFormatsInfoAudioItem2>;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseMediator {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseMediatorListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromisePlayabilityChecker {
  _createMediaElement(): unknown;
  isMSEPlayable(arg0: unknown): unknown;
  isPlayable(arg0: unknown, arg1: unknown): unknown;
  isURLPlayable(arg0: unknown, arg1: unknown): unknown;
  isWebKitMediaKeysPlayable(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromisePlayerContainerManager {
  eject(arg0: unknown): unknown;
  inject(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseStatistics {
  _bandwidthEstimator: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseAbrManager;
  getSample(arg0: unknown, arg1: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseSubtitleManager {
  _activeLanguage?: unknown;
  _crossOrigin: null;
  _currentVideoContent: null;
  _deactivateListeners: boolean;
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _displayedCues: Array<unknown>;
  _emitDisplayedCues(): unknown;
  _emitSubtitleLanguageChanged(): unknown;
  _isVisible: boolean;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseSubtitleManagerListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _onAddTrack(): unknown;
  _onEnter(arg0: unknown): unknown;
  _onExit(arg0: unknown): unknown;
  _onLoadedMetadata(): unknown;
  _player: null;
  _preferredLanguage: string;
  _subscribeToCueEvents(arg0: unknown): unknown;
  _switchActiveTextTrack(): unknown;
  _unsubscribeFromCueEvents(): unknown;
  _unsubscribers: Array<unknown>;
  _updateActiveLanguage(): unknown;
  _updateTextTracks(): unknown;
  _updateVisibleState(): unknown;
  activateListeners(): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  areListenersActivated(): unknown;
  clear(): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  deactivateListeners(): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getActiveLanguage(): unknown;
  getAvailableLanguages(): Array<unknown>;
  hide(): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  setLanguage(arg0: unknown): unknown;
  setPlayer(arg0: unknown): unknown;
  setVideoContent(arg0: unknown): unknown;
  show(): unknown;
  visible(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseVideoResolver {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoResolverListeners;
  _metaListeners: UBILoggerEventsEmitterMetaListeners;
  _parseManifestResponse(arg0: unknown): unknown;
  _transport: VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  getInitSegmentURLs(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): unknown;
  getManifest(arg0: unknown): unknown;
  getSegmentURLs(
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: unknown,
    arg4: unknown
  ): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(arg0: unknown): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescer {
  _addEvent(arg0: unknown): unknown;
  _cancelPendingEvents(): unknown;
  _flushTimer: null;
  _getCurrentPosition(): unknown;
  _lastEmittedState: VideoAPIPlayerListPlayerTrackPlayerPromisePromiseVideoStateCoalescerLastEmittedState;
  _onFlush(arg0: unknown): unknown;
  _pendingEvents: Array<unknown>;
  _pendingGroupPositionMs: null;
  _reconcileAndFlush(): unknown;
  _shouldSuppressEmission(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  addSurfaceEvent(arg0: unknown): unknown;
  addVisibilityEvent(arg0: unknown): unknown;
  flush(): unknown;
  hasPendingEvents(): boolean;
}

export interface VideoAPIVideoCoordinatorPlayerRouterAdPlayerCoreVideoPlayerReporterStandalonePlayerPublicTransport {
  _dispatchFromStore(arg0: unknown, arg1: unknown): unknown;
  _listeners: VideoAPIPlayerPublicTransportListeners;
  _metaListeners: VideoAPIPlayerPublicTransportMetaListeners;
  _onAddConnectionIdListener(arg0: unknown, arg1: unknown): unknown;
  _onRemoveConnectionIdListener(arg0: unknown, arg1: unknown): unknown;
  addListener(arg0: unknown, arg1: unknown): unknown;
  addListeners(arg0: unknown): unknown;
  createEvent(arg0: unknown, arg1: unknown): unknown;
  emit(arg0: unknown, arg1: unknown): unknown;
  emitAndWait(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  emitEvent(arg0: unknown): unknown;
  emitEventAndWait(arg0: unknown, arg1: unknown): unknown;
  emitEventSync(arg0: unknown): unknown;
  emitSync(arg0: unknown, arg1: unknown): unknown;
  EVENT_ACCESS_TOKEN: string;
  EVENT_CONNECTION_ID: string;
  EVENT_CONNECTION_OFFLINE: string;
  EVENT_CONNECTION_ONLINE: string;
  EVENT_ENDPOINTS_RESOLVED: string;
  getConnectionId(): Promise<string>;
  getEndpoints(): TransportEndpoints;
  getInitTime(): number;
  getLastToken(): string;
  getPluginAPI(arg0: unknown): unknown;
  handlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  hasPlugin(arg0: unknown): unknown;
  matchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  on(arg0: unknown, arg1: unknown): unknown;
  onAddListener(arg0: unknown, arg1: unknown): unknown;
  once(arg0: unknown, arg1: unknown): unknown;
  onRemoveListener(arg0: unknown, arg1: unknown): unknown;
  proxyEmit(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  proxyEmitAll(arg0: unknown, arg1: unknown): unknown;
  proxyEmitAllSync(arg0: unknown, arg1: unknown): unknown;
  proxyEmitSync(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  removeAllListeners(): unknown;
  removeListener(arg0: unknown, arg1: unknown): unknown;
  removeListeners(arg0: unknown): unknown;
  request(arg0: unknown, arg1: unknown): unknown;
  StatusCode: Record<string, number | string>;
  StatusFamily: Record<string, number | string>;
  unhandlePushRequests(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  unmatchMessages(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayer {
  _config: VideoAPIVideoCoordinatorConfig;
  _coreVideoPlayerReporter: VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporter;
  _createMarkerPlaybackObserver(arg0: unknown): unknown;
  _createStandalonePlayer(): unknown;
  _failPlayback(): unknown;
  _generatePlaybackObservers(arg0: unknown): unknown;
  _hasValidRoyaltyReporting(arg0: unknown, arg1: unknown): unknown;
  _initEventBridge(arg0: unknown): unknown;
  _onPlayerInitializationDone(): unknown;
  _onPlayerInitializationFailed(arg0: unknown): unknown;
  _onStateChanged(arg0: unknown): unknown;
  _parseMarker(arg0: unknown): unknown;
  _playerAvailable: boolean;
  _standalonePlayer: VideoAPIPlayer;
  getCurrentState(): Promise<VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState>;
  getEventBridge(): unknown;
  getMediaElement(): unknown;
  getPlaybackId(): unknown;
  getStandalonePlayer(): VideoAPIPlayer;
  handleRoyaltyReportingFailure(): unknown;
  hideNode(): unknown;
  hideSubtitles(): unknown;
  pause(): unknown;
  playTracks(arg0: unknown, arg1: unknown, arg2: unknown): unknown;
  rebuildMarkers(arg0: unknown): unknown;
  release(): unknown;
  resume(): unknown;
  seek(arg0: unknown): unknown;
  setPlaybackSpeed(arg0: unknown): unknown;
  setPlayerVisibility(arg0: unknown): unknown;
  setSubtitleLanguage(arg0: unknown): unknown;
  setVideoSurface(arg0: unknown): unknown;
  setVolume(arg0: unknown): unknown;
  setWindow(arg0: unknown): unknown;
  showNode(): unknown;
  showSubtitles(): unknown;
  stop(): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporter {
  _convertPlayerStateToUpdatePayload(arg0: unknown): unknown;
  _cosmos: Cosmos;
  _isVideoVisibe: boolean;
  _lastKnownPosition: number;
  _lastPlayerState: VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState;
  _listeners: VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterListeners;
  _onBeforePlayerLoad(arg0: unknown): unknown;
  _onError(arg0: unknown): unknown;
  _onMarkerReached(arg0: unknown): unknown;
  _onPaused(arg0: unknown): unknown;
  _onPlaying(arg0: unknown): unknown;
  _onPositionChanged(arg0: unknown): unknown;
  _onProgress(arg0: unknown): unknown;
  _onSeeking(): unknown;
  _onStateChanged(arg0: unknown): unknown;
  _onStopped(arg0: unknown): unknown;
  _onTrackEnded(arg0: unknown): unknown;
  _onVideoSurfaceChanged(arg0: unknown): unknown;
  _onVideoVisibilityChanged(arg0: unknown): unknown;
  _pausedSinceLastActiveBroadcast: boolean;
  _playbackStack: string;
  _seekNotYetReported: boolean;
  _sendAdvance(arg0: unknown): unknown;
  _sendFinalStatePayload(arg0: unknown): unknown;
  _sendPlaybackError(arg0: unknown): unknown;
  _sendPlaybackState(arg0: unknown): unknown;
  _sendPlaybackStatePayload(arg0: unknown): unknown;
  _standalonePlayer: VideoAPIPlayer;
  _streamingType: string;
  captureFormerPosition(): unknown;
  release(): unknown;
  sendContextPlayerError(arg0: unknown): unknown;
  sendCurrentPlaybackState(): unknown;
  setMarkerEventSource(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerState {
  list: null;
  options: null;
  playbackState: VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState;
  track: null;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackState {
  buffering: boolean;
  content_metadata: Record<string, unknown>;
  duration: number;
  loop: boolean;
  media_info: Record<string, unknown>;
  media_quality: Record<string, unknown>;
  media_type: null;
  muted: boolean;
  playback_speed: number;
  playback_speed_selected: number;
  player_element: VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackStatePlayerElement;
  playing: boolean;
  position: number;
  protected: boolean;
  protection_info: Record<string, unknown>;
  tracking_data: null;
  volume: number;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterLastPlayerStatePlaybackStatePlayerElement {
  height: number;
  src?: unknown;
  width: number;
}

export interface VideoAPIVideoCoordinatorPlayerRouterMainPlayerCoreVideoPlayerReporterListeners {
  BEFORE_PLAYER_LOAD(arg0: unknown): unknown;
  ERROR(arg0: unknown): unknown;
  PAUSED(arg0: unknown): unknown;
  PLAYING(arg0: unknown): unknown;
  POSITION_CHANGED(arg0: unknown): unknown;
  PROGRESS(arg0: unknown): unknown;
  SEEKING(): unknown;
  STATE_CHANGED(arg0: unknown): unknown;
  STOPPED(arg0: unknown): unknown;
  TRACK_ENDED(arg0: unknown): unknown;
  VIDEO_SURFACE_CHANGED(arg0: unknown): unknown;
  VIDEO_VISIBILITY_CHANGED(arg0: unknown): unknown;
}

export interface VideoAPIVideoCoordinatorSubVolumeSub {
  cancel(): unknown;
}

export interface VideoAPIVideoCoordinatorVideoContextPlayerSub {
  cancel(): unknown;
}

export interface VideoElementAppendedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoElementAppendedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoElementRemovedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoElementRemovedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoManifestResolvedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoProfileChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoSurfaceChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VIDEOSURFACECHANGEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoSurfaceChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VIDEOSURFACECHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoSurfaceChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoVisibilityChangedItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VIDEOVISIBILITYCHANGEDItem {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoVisibilityChangedItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VIDEOVISIBILITYCHANGEDItem2 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface VideoVisibilityChangedItem3 {
  listener(arg0: unknown): unknown;
  options: Record<string, unknown>;
}

export interface YourLibraryTagsAPIClient {
  options: Record<string, unknown>;
  streamYourLibraryTags(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
}

export interface YourLibraryTagsAPILibraryClient {
  all(arg0: unknown, arg1: unknown): unknown;
  alsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  contains(arg0: unknown, arg1: unknown): unknown;
  decorate(arg0: unknown, arg1: unknown): unknown;
  getArtistPlaylists(arg0: unknown, arg1: unknown): unknown;
  getKeys(arg0: unknown, arg1: unknown): unknown;
  isCurated(arg0: unknown, arg1: unknown): unknown;
  movePin(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  pin(arg0: unknown, arg1: unknown): unknown;
  setFilterOrder(arg0: unknown, arg1: unknown): unknown;
  streamAll(arg0: unknown, arg1: unknown): unknown;
  streamAlsoAvailableOffline(arg0: unknown, arg1: unknown): unknown;
  streamContains(arg0: unknown, arg1: unknown): unknown;
  streamDecorate(arg0: unknown, arg1: unknown): unknown;
  streamIsCurated(arg0: unknown, arg1: unknown): unknown;
  streamTransferProgress(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  unPin(arg0: unknown, arg1: unknown): unknown;
}

export interface ZoomAPICapabilities {
  canGetZoomLevel: boolean;
  canSetZoomLevel: boolean;
  canZoomIn: boolean;
  canZoomOut: boolean;
}

export interface ZoomAPIZoomEsperanto {
  getZoomLevel(arg0: unknown, arg1: unknown): unknown;
  options: Record<string, unknown>;
  setZoomLevel(arg0: unknown, arg1: unknown): unknown;
  transport: EsperantoTransport;
  zoomIn(arg0: unknown, arg1: unknown): unknown;
  zoomOut(arg0: unknown, arg1: unknown): unknown;
}
